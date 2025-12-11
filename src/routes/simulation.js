import express from 'express';
import { terminalCommands } from '../data/terminal-commands.js';
import { emailTemplates } from '../data/email-templates.js';

const router = express.Router();

// Get terminal command sequence for backdoor attack
router.get('/terminal/commands', (req, res) => {
    try {
        const phase = req.query.phase || 'all';

        let commands;
        if (phase === 'all') {
            commands = terminalCommands;
        } else {
            commands = terminalCommands.filter(cmd => cmd.phase === phase);
        }

        res.json({
            success: true,
            commands,
            total: commands.length,
            phases: ['reconnaissance', 'exploitation', 'persistence', 'exfiltration', 'cleanup']
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Execute single terminal command (simulation)
router.post('/terminal/execute', (req, res) => {
    try {
        const { command } = req.body;

        const cmdInfo = terminalCommands.find(c => c.command === command);

        if (cmdInfo) {
            res.json({
                success: true,
                command: cmdInfo.command,
                output: cmdInfo.output,
                type: cmdInfo.type,
                delay: cmdInfo.delay
            });
        } else {
            res.json({
                success: true,
                command,
                output: `bash: ${command.split(' ')[0]}: command executed`,
                type: 'output',
                delay: 500
            });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get phishing email templates
router.get('/phishing/templates', (req, res) => {
    try {
        res.json({
            success: true,
            templates: emailTemplates,
            total: emailTemplates.length
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Send phishing email (simulation)
router.post('/phishing/send', async (req, res) => {
    try {
        const { templateId, targetEmail, targetName } = req.body;

        const template = emailTemplates.find(t => t.id === templateId) || emailTemplates[0];

        // Simulate email sending delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        const email = {
            id: `email_${Date.now()}`,
            from: template.from,
            to: targetEmail,
            subject: template.subject.replace('{{name}}', targetName || 'User'),
            body: template.body.replace('{{name}}', targetName || 'User'),
            sentAt: new Date().toISOString(),
            status: 'delivered'
        };

        res.json({
            success: true,
            email,
            tip: 'The victim typically clicks the link within 1-5 minutes'
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Simulate victim clicking phishing link
router.post('/phishing/victim-click', async (req, res) => {
    try {
        const { emailId, targetEmail } = req.body;

        // Simulate random delay for victim clicking (2-8 seconds in simulation)
        const clickDelay = 2000 + Math.random() * 6000;
        await new Promise(resolve => setTimeout(resolve, clickDelay));

        // Simulate credential capture
        const capturedData = {
            email: targetEmail,
            password: generateFakePassword(),
            ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            capturedAt: new Date().toISOString(),
            twoFactorCode: Math.floor(100000 + Math.random() * 900000).toString()
        };

        res.json({
            success: true,
            victimClicked: true,
            capturedData,
            message: '🎯 Credentials captured successfully!'
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Cookie attack simulation steps
router.get('/cookie/steps', (req, res) => {
    try {
        const steps = [
            {
                step: 1,
                title: 'Cookie Interception',
                description: 'Intercept HTTP traffic to capture session cookies',
                actions: ['Monitor network traffic', 'Capture Set-Cookie headers', 'Extract session token']
            },
            {
                step: 2,
                title: 'Cookie Analysis',
                description: 'Analyze the structure and encryption of the cookie',
                actions: ['Decode Base64 content', 'Identify hash algorithm (MD5)', 'Extract user ID and signature']
            },
            {
                step: 3,
                title: 'Secret Key Extraction',
                description: 'Extract or brute-force the secret signing key',
                actions: ['Analyze signature pattern', 'Apply rainbow table attack', 'Recover secret key: yahoo_secret_2014']
            },
            {
                step: 4,
                title: 'Cookie Forging',
                description: 'Create a forged cookie with admin privileges',
                actions: ['Set user ID to admin (1)', 'Generate valid signature', 'Inject forged cookie']
            }
        ];

        res.json({ success: true, steps });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Backdoor installation simulation
router.get('/backdoor/info', (req, res) => {
    try {
        const backdoorInfo = {
            name: 'Yahoo FTP Backdoor',
            type: 'Data Exfiltration',
            targetServer: 'yahoo-db-primary.internal',
            exfilServer: '185.123.45.67',
            capabilities: [
                'Full database access',
                'Automated data transfer (FTP)',
                'Persistence via crontab',
                'Log cleanup to avoid detection'
            ],
            estimatedData: {
                totalRecords: '3,000,000,000',
                dataSize: '2.8 TB',
                transferTime: '~48 hours'
            }
        };

        res.json({ success: true, backdoorInfo });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Helper functions
function generateFakePassword() {
    const adjectives = ['Secure', 'Strong', 'Yahoo', 'Admin', 'Super'];
    const nouns = ['Password', 'Secret', 'Access', 'Key', 'Token'];
    const numbers = Math.floor(100 + Math.random() * 900);
    const special = ['!', '@', '#', '$', '%'][Math.floor(Math.random() * 5)];

    return `${adjectives[Math.floor(Math.random() * adjectives.length)]}${nouns[Math.floor(Math.random() * nouns.length)]}${numbers}${special}`;
}

export default router;
