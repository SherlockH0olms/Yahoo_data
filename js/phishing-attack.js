// Phishing Attack Simulation JavaScript
// Spear-Phishing Attack Module

let currentStep = 1;
let emailSent = false;
let credentialsCaptured = false;

// Email templates
const emailTemplates = {
    'urgent-security': {
        subject: '⚠️ URGENT: Suspicious Activity on Your Account - Action Required',
        body: `Dear {{name}},

We have detected unusual sign-in activity on your Yahoo account from an unrecognized device.

📍 Location: Moscow, Russia
🖥️ Device: Unknown Windows PC
⏰ Time: {{time}}

If this was not you, please verify your identity immediately:

🔐 VERIFY YOUR ACCOUNT:
https://yahooo-security.com/verify-account

⚠️ WARNING: If you do not verify within 2 hours, your account will be suspended.`
    },
    'password-expiry': {
        subject: '🔑 Your Yahoo Password Will Expire in 24 Hours',
        body: `Hello {{name}},

Your Yahoo account password is set to expire in 24 hours as per our updated security policy.

To avoid losing access:

🔑 UPDATE PASSWORD NOW:
https://yahoo-accounts.net/password-reset

Current Status:
• Last changed: 6 months ago
• Strength: Weak

Failure to update will result in account lockout.`
    },
    'admin-verification': {
        subject: '[INTERNAL] Admin Access Verification Required - Priority 1',
        body: `Hi {{name}},

As part of our annual security audit, all administrator accounts require immediate re-verification.

Your admin access will be revoked if not verified by end of business today.

🔐 ADMIN VERIFICATION PORTAL:
https://yahoo-internal.com/admin-verify

Required: Current credentials + Security token

Priority: HIGH
Ticket: IT-SEC-2014-1247`
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateEmailPreview();
});

// Update email preview based on selected template
function updateEmailPreview() {
    const templateId = document.getElementById('email-template')?.value || 'urgent-security';
    const targetAdmin = document.getElementById('target-admin')?.value || 'michael.adams@yahoo-inc.com';
    const template = emailTemplates[templateId];

    if (!template) return;

    const name = targetAdmin.split('@')[0].split('.').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ');
    const time = new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC';

    document.getElementById('preview-to').textContent = targetAdmin;
    document.getElementById('preview-subject').textContent = template.subject;

    const bodyHtml = template.body
        .replace(/{{name}}/g, name)
        .replace(/{{time}}/g, time)
        .replace(/https?:\/\/[^\s]+/g, '<a href="#" class="text-blue-600 underline">$&</a>')
        .replace(/\n/g, '<br>');

    document.getElementById('preview-body').innerHTML = bodyHtml;
}

// Navigate to step
function goToStep(step) {
    document.querySelectorAll('.step-content').forEach(el => {
        el.style.display = 'none';
    });

    const targetContent = document.getElementById(`content-step-${step}`);
    if (targetContent) {
        targetContent.style.display = 'block';
    }

    for (let i = 1; i <= 4; i++) {
        const indicator = document.getElementById(`step-${i}`);
        if (indicator) {
            indicator.classList.remove('active', 'completed');
            if (i < step) {
                indicator.classList.add('completed');
            } else if (i === step) {
                indicator.classList.add('active');
            }
        }

        if (i < 4) {
            const line = document.getElementById(`line-${i}-${i + 1}`);
            if (line) {
                line.style.backgroundColor = i < step ? '#00ff41' : '#374151';
            }
        }
    }

    currentStep = step;
}

// Send phishing email
async function sendPhishingEmail() {
    goToStep(2);

    const progress = document.getElementById('send-progress');
    const percent = document.getElementById('send-percent');
    const statusContainer = document.getElementById('sending-status');

    // Animate progress
    for (let i = 0; i <= 100; i += 5) {
        await new Promise(resolve => setTimeout(resolve, 100));
        progress.style.width = i + '%';
        percent.textContent = i + '%';

        if (i === 30) {
            statusContainer.innerHTML = `
        <div class="flex items-center gap-2 text-sm">
          <span class="w-2 h-2 bg-green-500 rounded-full"></span>
          <span class="text-green-400">SMTP connection established</span>
        </div>
        <div class="flex items-center gap-2 text-sm">
          <span class="w-2 h-2 bg-green-500 rounded-full"></span>
          <span class="text-green-400">Email headers constructed</span>
        </div>
        <div class="flex items-center gap-2 text-sm">
          <span class="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
          <span class="text-gray-400">Sending email body...</span>
        </div>
      `;
        }

        if (i === 70) {
            statusContainer.innerHTML = `
        <div class="flex items-center gap-2 text-sm">
          <span class="w-2 h-2 bg-green-500 rounded-full"></span>
          <span class="text-green-400">SMTP connection established</span>
        </div>
        <div class="flex items-center gap-2 text-sm">
          <span class="w-2 h-2 bg-green-500 rounded-full"></span>
          <span class="text-green-400">Email headers constructed</span>
        </div>
        <div class="flex items-center gap-2 text-sm">
          <span class="w-2 h-2 bg-green-500 rounded-full"></span>
          <span class="text-green-400">Email body sent</span>
        </div>
        <div class="flex items-center gap-2 text-sm">
          <span class="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
          <span class="text-gray-400">Awaiting delivery confirmation...</span>
        </div>
      `;
        }
    }

    // Email sent
    statusContainer.innerHTML = `
    <div class="flex items-center gap-2 text-sm">
      <span class="w-2 h-2 bg-green-500 rounded-full"></span>
      <span class="text-green-400">SMTP connection established</span>
    </div>
    <div class="flex items-center gap-2 text-sm">
      <span class="w-2 h-2 bg-green-500 rounded-full"></span>
      <span class="text-green-400">Email headers constructed</span>
    </div>
    <div class="flex items-center gap-2 text-sm">
      <span class="w-2 h-2 bg-green-500 rounded-full"></span>
      <span class="text-green-400">Email body sent</span>
    </div>
    <div class="flex items-center gap-2 text-sm">
      <span class="w-2 h-2 bg-green-500 rounded-full"></span>
      <span class="text-green-400">Delivery confirmed!</span>
    </div>
  `;

    emailSent = true;

    // Auto advance to step 3 after delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    goToStep(3);

    // Set delivery time
    document.getElementById('time-delivered').textContent = formatTime();
}

// Simulate victim response
async function simulateVictimResponse() {
    const btn = document.getElementById('btn-simulate');
    btn.disabled = true;
    btn.innerHTML = `<span class="flex items-center gap-2">
    <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    Gözlənilir...
  </span>`;

    // Event 1: Email opened
    await new Promise(resolve => setTimeout(resolve, 2000));
    const eventOpened = document.getElementById('event-opened');
    eventOpened.classList.remove('opacity-50');
    eventOpened.querySelector('.rounded-full').classList.remove('bg-gray-500');
    eventOpened.querySelector('.rounded-full').classList.add('bg-yellow-500');
    document.getElementById('time-opened').textContent = formatTime();

    // Event 2: Link clicked
    await new Promise(resolve => setTimeout(resolve, 2500));
    const eventClicked = document.getElementById('event-clicked');
    eventClicked.classList.remove('opacity-50');
    eventClicked.querySelector('.rounded-full').classList.remove('bg-gray-500');
    eventClicked.querySelector('.rounded-full').classList.add('bg-orange-500');
    document.getElementById('time-clicked').textContent = formatTime();

    // Simulate typing in fake login
    await simulateFakeLogin();

    // Event 3: Credentials entered
    await new Promise(resolve => setTimeout(resolve, 1500));
    const eventCredentials = document.getElementById('event-credentials');
    eventCredentials.classList.remove('opacity-50');
    eventCredentials.querySelector('.rounded-full').classList.remove('bg-gray-500');
    eventCredentials.querySelector('.rounded-full').classList.add('bg-red-500');
    document.getElementById('time-credentials').textContent = formatTime();

    credentialsCaptured = true;

    // Auto advance to step 4
    await new Promise(resolve => setTimeout(resolve, 1000));
    goToStep(4);
    showCapturedCredentials();
}

// Simulate fake login form being filled
async function simulateFakeLogin() {
    const targetAdmin = document.getElementById('target-admin').value;
    const fakeEmail = document.getElementById('fake-email');
    const fakePassword = document.getElementById('fake-password');
    const fake2FA = document.getElementById('fake-2fa');

    // Type email
    await typeIntoField(fakeEmail, targetAdmin);
    await new Promise(resolve => setTimeout(resolve, 500));

    // Type password (masked)
    await typeIntoField(fakePassword, 'SecurePass123!');
    await new Promise(resolve => setTimeout(resolve, 500));

    // Type 2FA
    await typeIntoField(fake2FA, '847291');
}

// Type text into field character by character
async function typeIntoField(field, text) {
    field.value = '';
    for (let i = 0; i < text.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 80 + Math.random() * 50));
        field.value += field.type === 'password' ? '*' : text[i];
    }
}

// Show captured credentials
function showCapturedCredentials() {
    const targetAdmin = document.getElementById('target-admin').value;
    const password = generateRandomPassword();
    const twoFA = Math.floor(100000 + Math.random() * 900000).toString();
    const ip = generateRandomIP();

    document.getElementById('cred-email').textContent = targetAdmin;
    document.getElementById('cred-password').textContent = password;
    document.getElementById('cred-2fa').textContent = twoFA;
    document.getElementById('cred-ip').textContent = ip;
    document.getElementById('cred-time').textContent = new Date().toISOString();
}

// Helper functions
function formatTime() {
    const now = new Date();
    return now.toLocaleTimeString('az-AZ', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function generateRandomPassword() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';
    let password = '';
    for (let i = 0; i < 12; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

function generateRandomIP() {
    return `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}
