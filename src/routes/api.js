import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from '../utils/database.js';
import { fakeUsers } from '../data/fake-users.js';

const router = express.Router();

// Get all fake users
router.get('/users', (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 50;
        const offset = parseInt(req.query.offset) || 0;

        const users = fakeUsers.slice(offset, offset + limit);

        res.json({
            success: true,
            data: users,
            total: fakeUsers.length,
            limit,
            offset
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get single user by ID
router.get('/users/:id', (req, res) => {
    try {
        const user = fakeUsers.find(u => u.id === parseInt(req.params.id));

        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        res.json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get admin users
router.get('/admins', (req, res) => {
    try {
        const admins = fakeUsers.filter(u => u.isAdmin);
        res.json({ success: true, data: admins, total: admins.length });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Start attack session
router.post('/attack/start', (req, res) => {
    try {
        const { attackType } = req.body;
        const sessionId = uuidv4();

        const db = getDatabase();
        db.prepare(`
      INSERT INTO sessions (id, attack_type, status)
      VALUES (?, ?, 'in_progress')
    `).run(sessionId, attackType);

        res.json({
            success: true,
            sessionId,
            attackType,
            startedAt: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Log attack step
router.post('/attack/log', (req, res) => {
    try {
        const { sessionId, stepNumber, stepName, data } = req.body;

        const db = getDatabase();
        db.prepare(`
      INSERT INTO attack_logs (session_id, attack_type, step_number, step_name, data)
      VALUES (?, (SELECT attack_type FROM sessions WHERE id = ?), ?, ?, ?)
    `).run(sessionId, sessionId, stepNumber, stepName, JSON.stringify(data || {}));

        res.json({ success: true, logged: true });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Complete attack session
router.post('/attack/complete', (req, res) => {
    try {
        const { sessionId } = req.body;

        const db = getDatabase();
        db.prepare(`
      UPDATE sessions SET status = 'completed', completed_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(sessionId);

        res.json({ success: true, completed: true });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get attack statistics
router.get('/stats', (req, res) => {
    try {
        const db = getDatabase();

        const totalSessions = db.prepare('SELECT COUNT(*) as count FROM sessions').get();
        const completedSessions = db.prepare("SELECT COUNT(*) as count FROM sessions WHERE status = 'completed'").get();
        const attackTypes = db.prepare(`
      SELECT attack_type, COUNT(*) as count 
      FROM sessions 
      GROUP BY attack_type
    `).all();

        res.json({
            success: true,
            stats: {
                totalSessions: totalSessions.count,
                completedSessions: completedSessions.count,
                attackTypes: attackTypes
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Cookie manipulation endpoints
router.post('/cookie/analyze', (req, res) => {
    try {
        const { cookie } = req.body;

        // Parse cookie
        const parts = cookie.split('&');
        const analysis = {
            raw: cookie,
            decoded: {},
            vulnerabilities: []
        };

        parts.forEach(part => {
            const [key, value] = part.split('=');
            analysis.decoded[key.replace('Y=', '')] = value;
        });

        // Check for vulnerabilities
        if (analysis.decoded.s && analysis.decoded.s.length === 8) {
            analysis.vulnerabilities.push({
                type: 'WEAK_HASH',
                severity: 'CRITICAL',
                description: 'MD5 hash detected - vulnerable to collision attacks'
            });
        }

        if (analysis.decoded.n && parseInt(analysis.decoded.n) < 1000) {
            analysis.vulnerabilities.push({
                type: 'PREDICTABLE_ID',
                severity: 'HIGH',
                description: 'Low user ID detected - likely admin account'
            });
        }

        res.json({ success: true, analysis });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/cookie/forge', (req, res) => {
    try {
        const { targetUserId, secretKey } = req.body;

        const timestamp = Date.now();
        const signature = simpleHash(`${targetUserId}${timestamp}${secretKey || 'yahoo_secret_2014'}`);

        const forgedCookie = `Y=v=1&n=${targetUserId}&l=en-US&t=${timestamp}&s=${signature}`;

        res.json({
            success: true,
            forgedCookie,
            targetUserId,
            timestamp,
            signature,
            warning: '⚠️ This is a SIMULATION only - do not use for real attacks!'
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Helper function
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(16).padStart(8, '0');
}

export default router;
