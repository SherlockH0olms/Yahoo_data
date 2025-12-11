// Cookie Attack Simulation JavaScript
// Forged Cookie Attack Module

let currentStep = 1;
let interceptedCookie = null;
let forgedCookie = null;

// Sample user data for admin panel
const sampleUsers = [
    { id: 1, email: 'admin@yahoo-inc.com', hash: '5f4dcc3b...', status: 'Admin' },
    { id: 2, email: 'michael.adams@yahoo.com', hash: 'e99a18c4...', status: 'Active' },
    { id: 3, email: 'sarah.chen@yahoo.com', hash: 'd8578edf...', status: 'Active' },
    { id: 4, email: 'james.wilson@yahoo.com', hash: '25d55ad2...', status: 'Active' },
    { id: 5, email: 'emily.brown@yahoo.com', hash: '5d414024...', status: 'Active' },
    { id: 6, email: 'john.smith@yahoo.com', hash: '098f6bcd...', status: 'Active' },
    { id: 7, email: 'lisa.johnson@yahoo.com', hash: '1a1dc91c...', status: 'Active' },
    { id: 8, email: 'robert.williams@yahoo.com', hash: 'e10adc39...', status: 'Suspended' }
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateTimestamp();
    populateUserTable();
});

// Update timestamp field
function updateTimestamp() {
    const timestampField = document.getElementById('forge-timestamp');
    if (timestampField) {
        timestampField.value = Date.now();
    }
}

// Populate user table in step 4
function populateUserTable() {
    const tableBody = document.getElementById('user-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = sampleUsers.map(user => `
    <tr class="hover:bg-gray-50">
      <td class="px-4 py-3 font-mono">${user.id}</td>
      <td class="px-4 py-3">${user.email}</td>
      <td class="px-4 py-3 font-mono text-xs">${user.hash}</td>
      <td class="px-4 py-3">
        <span class="px-2 py-1 rounded text-xs ${user.status === 'Admin' ? 'bg-red-100 text-red-600' : user.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}">
          ${user.status}
        </span>
      </td>
    </tr>
  `).join('');
}

// Navigate to step
function goToStep(step) {
    // Hide all step contents
    document.querySelectorAll('.step-content').forEach(el => {
        el.style.display = 'none';
    });

    // Show target step
    const targetContent = document.getElementById(`content-step-${step}`);
    if (targetContent) {
        targetContent.style.display = 'block';
    }

    // Update step indicators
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

        // Update progress lines
        if (i < 4) {
            const line = document.getElementById(`line-${i}-${i + 1}`);
            if (line) {
                line.style.backgroundColor = i < step ? '#00ff41' : '#374151';
            }
        }
    }

    currentStep = step;

    // Step-specific initializations
    if (step === 3) {
        updateTimestamp();
    }
}

// Start network interception simulation
async function startInterception() {
    const btn = document.getElementById('btn-intercept');
    const networkLog = document.getElementById('network-log');
    const httpHeaders = document.getElementById('http-headers');
    const capturedBox = document.getElementById('captured-cookie-box');
    const capturedCookieEl = document.getElementById('captured-cookie');

    btn.disabled = true;
    btn.innerHTML = `<span class="flex items-center gap-2">
    <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    İzlənir...
  </span>`;

    // Network log entries
    const networkEntries = [
        { text: '[INFO] Starting packet capture on eth0...', delay: 500 },
        { text: '[INFO] Filtering HTTP/HTTPS traffic...', delay: 800 },
        { text: '[*] Captured: GET /mail HTTP/1.1', delay: 1500 },
        { text: '[*] Captured: POST /login HTTP/1.1', delay: 2000 },
        { text: '[!] Cookie header detected!', delay: 2500, type: 'warning' },
        { text: '[+] Session cookie intercepted!', delay: 3000, type: 'success' }
    ];

    for (const entry of networkEntries) {
        await new Promise(resolve => setTimeout(resolve, entry.delay));
        const line = document.createElement('div');
        line.className = entry.type === 'success' ? 'text-green-400' : entry.type === 'warning' ? 'text-yellow-400' : 'text-gray-400';
        line.textContent = entry.text;
        networkLog.appendChild(line);
        networkLog.scrollTop = networkLog.scrollHeight;
    }

    // Show HTTP headers
    await new Promise(resolve => setTimeout(resolve, 500));
    httpHeaders.innerHTML = `
    <div class="text-cyan-400">GET /mail HTTP/1.1</div>
    <div class="text-gray-400">Host: mail.yahoo.com</div>
    <div class="text-gray-400">User-Agent: Mozilla/5.0...</div>
    <div class="text-gray-400">Accept: text/html,application/xhtml+xml</div>
    <div class="text-yellow-400 mt-2">Cookie: Y=v=1&n=12345&l=en-US&t=${Date.now()}&s=a7f3b2c1</div>
    <div class="text-gray-400">Connection: keep-alive</div>
  `;

    // Show captured cookie
    await new Promise(resolve => setTimeout(resolve, 1000));
    interceptedCookie = `Y=v=1&n=12345&l=en-US&t=${Date.now()}&s=a7f3b2c1`;
    capturedCookieEl.textContent = interceptedCookie;
    capturedBox.style.display = 'block';

    // Show next button
    btn.style.display = 'none';
    document.getElementById('btn-next-1').style.display = 'inline-flex';
}

// Forge cookie
async function forgeCookie() {
    const targetUserId = document.getElementById('target-user-id').value;
    const secretKey = document.getElementById('secret-key').value;
    const timestamp = document.getElementById('forge-timestamp').value;
    const resultContainer = document.getElementById('forged-cookie-result');
    const signatureCalc = document.getElementById('signature-calc');
    const signatureOutput = document.getElementById('signature-output');

    // Show signature calculation
    signatureCalc.style.display = 'block';
    signatureOutput.innerHTML = '';

    const steps = [
        { text: '> Calculating signature...', delay: 300 },
        { text: `> user_id = ${targetUserId}`, delay: 500 },
        { text: `> timestamp = ${timestamp}`, delay: 700 },
        { text: `> secret_key = "${secretKey}"`, delay: 900 },
        { text: `> input = "${targetUserId}${timestamp}${secretKey}"`, delay: 1100 },
        { text: '> signature = MD5(input)', delay: 1300 }
    ];

    for (const step of steps) {
        await new Promise(resolve => setTimeout(resolve, step.delay));
        const line = document.createElement('div');
        line.className = 'text-gray-400';
        line.textContent = step.text;
        signatureOutput.appendChild(line);
    }

    // Calculate fake signature
    const signature = simpleHash(`${targetUserId}${timestamp}${secretKey}`);

    await new Promise(resolve => setTimeout(resolve, 500));
    const sigLine = document.createElement('div');
    sigLine.className = 'text-green-400 font-bold mt-2';
    sigLine.textContent = `> signature = ${signature}`;
    signatureOutput.appendChild(sigLine);

    // Generate forged cookie
    forgedCookie = `Y=v=1&n=${targetUserId}&l=en-US&t=${timestamp}&s=${signature}`;

    await new Promise(resolve => setTimeout(resolve, 800));
    resultContainer.innerHTML = `
    <div class="bg-red-900/30 border border-red-500/50 rounded-lg p-4 mb-4">
      <div class="flex items-center gap-2 mb-2">
        <span class="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
        <span class="text-red-400 font-semibold">Saxta Cookie Yaradıldı!</span>
      </div>
      <div class="font-mono text-sm break-all text-red-300">${forgedCookie}</div>
    </div>
    <div class="space-y-2 text-sm">
      <div class="flex justify-between p-2 bg-black/30 rounded">
        <span class="text-gray-400">Hədəf User ID</span>
        <span class="text-red-400 font-mono font-bold">${targetUserId}</span>
      </div>
      <div class="flex justify-between p-2 bg-black/30 rounded">
        <span class="text-gray-400">Yeni Signature</span>
        <span class="text-green-400 font-mono">${signature}</span>
      </div>
      <div class="flex justify-between p-2 bg-black/30 rounded">
        <span class="text-gray-400">Giriş Səviyyəsi</span>
        <span class="text-red-400 font-bold">${targetUserId === '1' ? 'SUPER ADMIN' : 'ADMIN'}</span>
      </div>
    </div>
  `;

    // Show next button
    document.getElementById('btn-next-3').style.display = 'inline-flex';
}

// Simple hash function (simulates MD5)
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(16).padStart(8, '0');
}
