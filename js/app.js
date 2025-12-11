// Main Application JavaScript
// Yahoo Breach Simulator - Professional Edition

// Socket.IO connection
let socket = null;

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    initSocket();
    initAnimations();
    initEventListeners();
});

// Initialize Socket.IO connection
function initSocket() {
    try {
        socket = io(window.location.origin, {
            transports: ['websocket', 'polling']
        });

        socket.on('connect', () => {
            console.log('🔌 Connected to server');
        });

        socket.on('disconnect', () => {
            console.log('❌ Disconnected from server');
        });

        socket.on('error', (error) => {
            console.error('Socket error:', error);
        });
    } catch (error) {
        console.warn('Socket.IO not available, running in standalone mode');
    }
}

// Initialize animations
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with animate-in class
    document.querySelectorAll('.animate-in').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Counter animation for stats
    animateCounters();
}

// Animate counter numbers
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');

    counters.forEach(counter => {
        const target = parseInt(counter.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = formatNumber(Math.floor(current));
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = formatNumber(target);
            }
        };

        updateCounter();
    });
}

// Format large numbers
function formatNumber(num) {
    if (num >= 1000000000) {
        return (num / 1000000000).toFixed(1) + 'B';
    } else if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Initialize event listeners
function initEventListeners() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // ESC to go back
        if (e.key === 'Escape') {
            if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
                window.location.href = '../index.html';
            }
        }
    });
}

// Typing effect for terminal
function typeText(element, text, speed = 50, callback = null) {
    let index = 0;
    const interval = setInterval(() => {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
        } else {
            clearInterval(interval);
            if (callback) callback();
        }
    }, speed);
}

// Add terminal line
function addTerminalLine(container, text, type = 'output', delay = 0) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const line = document.createElement('div');
            line.className = 'terminal-line ' + getTerminalClass(type);

            if (type === 'command') {
                line.innerHTML = `<span class="terminal-prompt">admin@yahoo-db:~$ </span><span class="terminal-command">${text}</span>`;
            } else {
                line.innerHTML = text;
            }

            container.appendChild(line);
            container.scrollTop = container.scrollHeight;
            resolve();
        }, delay);
    });
}

// Get terminal class based on type
function getTerminalClass(type) {
    const classes = {
        'command': '',
        'output': 'terminal-output',
        'success': 'terminal-success',
        'warning': 'terminal-warning',
        'error': 'terminal-error'
    };
    return classes[type] || 'terminal-output';
}

// Simple hash function (for simulation)
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(16).padStart(8, '0');
}

// Format bytes
function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Generate random IP
function generateRandomIP() {
    return `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}

// Generate random password
function generateRandomPassword() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';
    let password = '';
    for (let i = 0; i < 12; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

// Format timestamp
function formatTimestamp(date = new Date()) {
    return date.toISOString().slice(0, 19).replace('T', ' ');
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transform translate-y-full opacity-0 transition-all duration-300`;

    const colors = {
        'info': 'bg-blue-600',
        'success': 'bg-green-600',
        'warning': 'bg-yellow-600',
        'error': 'bg-red-600'
    };

    notification.classList.add(colors[type] || colors.info);
    notification.innerHTML = `
    <div class="flex items-center gap-3 text-white">
      <span>${message}</span>
    </div>
  `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-y-full', 'opacity-0');
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-y-full', 'opacity-0');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// API helper functions
async function fetchAPI(endpoint, options = {}) {
    try {
        const response = await fetch(`/api${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            }
        });
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return { success: false, error: error.message };
    }
}

// Start attack session
async function startAttackSession(attackType) {
    const response = await fetchAPI('/attack/start', {
        method: 'POST',
        body: JSON.stringify({ attackType })
    });

    if (response.success) {
        sessionStorage.setItem('currentSession', response.sessionId);
        return response.sessionId;
    }
    return null;
}

// Log attack step
async function logAttackStep(stepNumber, stepName, data = {}) {
    const sessionId = sessionStorage.getItem('currentSession');
    if (!sessionId) return;

    await fetchAPI('/attack/log', {
        method: 'POST',
        body: JSON.stringify({ sessionId, stepNumber, stepName, data })
    });
}

// Complete attack session
async function completeAttackSession() {
    const sessionId = sessionStorage.getItem('currentSession');
    if (!sessionId) return;

    await fetchAPI('/attack/complete', {
        method: 'POST',
        body: JSON.stringify({ sessionId })
    });

    sessionStorage.removeItem('currentSession');
}

// Export functions for use in other modules
window.YahooSim = {
    socket,
    typeText,
    addTerminalLine,
    simpleHash,
    formatBytes,
    formatTimestamp,
    generateRandomIP,
    generateRandomPassword,
    showNotification,
    fetchAPI,
    startAttackSession,
    logAttackStep,
    completeAttackSession
};
