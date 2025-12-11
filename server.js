import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import apiRoutes from './src/routes/api.js';
import simulationRoutes from './src/routes/simulation.js';
import { initDatabase } from './src/utils/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// API Routes
app.use('/api', apiRoutes);
app.use('/api/simulation', simulationRoutes);

// Socket.IO Connection Handler
io.on('connection', (socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);

    // Attack start event
    socket.on('attack:start', (data) => {
        console.log(`⚔️ Attack started: ${data.type}`);
        socket.emit('attack:progress', {
            step: 1,
            message: 'Attack simulation initialized...',
            timestamp: new Date().toISOString()
        });
    });

    // Terminal command execution
    socket.on('terminal:execute', async (data) => {
        const { command, sessionId } = data;
        console.log(`💻 Terminal command: ${command}`);

        // Simulate command execution delay
        await new Promise(resolve => setTimeout(resolve, 500));

        socket.emit('terminal:output', {
            sessionId,
            command,
            output: getCommandOutput(command),
            timestamp: new Date().toISOString()
        });
    });

    // Cookie forge request
    socket.on('cookie:forge', (data) => {
        const { userId, secretKey } = data;
        console.log(`🍪 Cookie forge request for user: ${userId}`);

        const forgedCookie = generateForgedCookie(userId, secretKey);

        socket.emit('cookie:forged', {
            cookie: forgedCookie,
            decoded: decodeCookie(forgedCookie),
            timestamp: new Date().toISOString()
        });
    });

    // Phishing email send
    socket.on('phishing:send', async (data) => {
        console.log(`📧 Phishing email sent to: ${data.targetEmail}`);

        // Simulate email delivery
        socket.emit('phishing:status', { status: 'sending', progress: 0 });
        await new Promise(resolve => setTimeout(resolve, 1000));
        socket.emit('phishing:status', { status: 'sending', progress: 50 });
        await new Promise(resolve => setTimeout(resolve, 1000));
        socket.emit('phishing:status', { status: 'delivered', progress: 100 });

        // Simulate victim response (random delay)
        const responseDelay = 3000 + Math.random() * 5000;
        await new Promise(resolve => setTimeout(resolve, responseDelay));

        socket.emit('phishing:response', {
            victimClicked: true,
            credentials: {
                email: data.targetEmail,
                password: '********',
                timestamp: new Date().toISOString()
            }
        });
    });

    // Data exfiltration progress
    socket.on('exfiltration:start', async (data) => {
        const totalBytes = 2800000000000; // 2.8 TB
        let transferred = 0;
        const chunkSize = totalBytes / 100;

        for (let i = 0; i <= 100; i++) {
            transferred = chunkSize * i;
            socket.emit('exfiltration:progress', {
                progress: i,
                transferred: formatBytes(transferred),
                total: formatBytes(totalBytes),
                speed: `${Math.floor(Math.random() * 500 + 500)} MB/s`,
                eta: `${Math.floor((100 - i) * 0.5)} seconds`
            });

            if (i < 100) {
                await new Promise(resolve => setTimeout(resolve, 50));
            }
        }

        socket.emit('exfiltration:complete', {
            totalTransferred: formatBytes(totalBytes),
            recordsExfiltrated: '3,000,000,000',
            duration: '48 hours',
            timestamp: new Date().toISOString()
        });
    });

    socket.on('disconnect', () => {
        console.log(`❌ Client disconnected: ${socket.id}`);
    });
});

// Helper functions
function getCommandOutput(command) {
    const outputs = {
        'whoami': 'root',
        'pwd': '/var/yahoo/database',
        'ls -la': `total 2.8T
drwxr-xr-x  5 root root 4096 Dec 10 2014 .
drwxr-xr-x 12 root root 4096 Dec 10 2014 ..
-rw-r--r--  1 root root 1.2T Dec 10 2014 users_full.sql
-rw-r--r--  1 root root 856G Dec 10 2014 passwords.sql
-rw-r--r--  1 root root 742G Dec 10 2014 security_questions.sql
-rw-r--r--  1 root root  24K Dec 10 2014 admin_accounts.sql`,
        'uname -a': 'Linux yahoo-db-primary 3.10.0 #1 SMP x86_64 GNU/Linux',
        'cat /etc/passwd': `root:x:0:0:root:/root:/bin/bash
yahoo_admin:x:1001:1001:Yahoo Admin:/home/yahoo_admin:/bin/bash
db_user:x:1002:1002:Database User:/var/yahoo/database:/bin/bash`,
        'default': 'Command executed successfully.'
    };

    return outputs[command] || outputs['default'];
}

function generateForgedCookie(userId, secretKey) {
    const timestamp = Date.now();
    const signature = simpleHash(`${userId}${timestamp}${secretKey}`);
    return `Y=v=1&n=${userId}&l=en-US&t=${timestamp}&s=${signature}`;
}

function decodeCookie(cookie) {
    const parts = cookie.split('&');
    const decoded = {};
    parts.forEach(part => {
        const [key, value] = part.split('=');
        decoded[key.replace('Y=', '')] = value;
    });
    return decoded;
}

function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(16).padStart(8, '0');
}

function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Initialize database and start server
const PORT = process.env.PORT || 3000;

initDatabase().then(() => {
    httpServer.listen(PORT, () => {
        console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   🔐 YAHOO BREACH SIMULATOR - PROFESSIONAL EDITION 🔐       ║
║                                                              ║
║   ⚠️  EDUCATIONAL PURPOSE ONLY - DO NOT USE FOR ATTACKS ⚠️   ║
║                                                              ║
║   Server running at: http://localhost:${PORT}                  ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
    `);
    });
}).catch(err => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
});

export { io };
