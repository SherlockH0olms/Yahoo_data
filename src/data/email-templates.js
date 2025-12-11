// Phishing email templates for spear-phishing simulation
// All emails are fictional and for educational purposes only

export const emailTemplates = [
    {
        id: "urgent-security",
        name: "Urgent Security Alert",
        from: "security-team@yahooo-security.com",
        fromDisplay: "Yahoo Security Team",
        subject: "⚠️ URGENT: Suspicious Activity on Your Account - Action Required",
        body: `Dear {{name}},

We have detected unusual sign-in activity on your Yahoo account from an unrecognized device.

📍 Location: Moscow, Russia
🖥️ Device: Unknown Windows PC
⏰ Time: ${new Date().toISOString().slice(0, 19).replace('T', ' ')} UTC

If this was not you, your account may be compromised. To protect your account, please verify your identity immediately:

🔐 VERIFY YOUR ACCOUNT NOW:
https://yahooo-security.com/verify-account?ref=SEC-2014-0847

⚠️ WARNING: If you do not verify within 2 hours, your account will be temporarily suspended for security reasons.

If you recognize this activity, you can ignore this email.

Best regards,
Yahoo Security Team
---
Internal Reference: SEC-2014-0847
This is an automated security notification.`,
        urgencyLevel: "critical",
        socialEngineeringTactics: ["urgency", "fear", "authority", "legitimacy"]
    },
    {
        id: "password-expiry",
        name: "Password Expiry Notice",
        from: "no-reply@yahoo-accounts.net",
        fromDisplay: "Yahoo Account Services",
        subject: "Your Yahoo Password Will Expire in 24 Hours",
        body: `Hello {{name}},

Your Yahoo account password is set to expire in 24 hours as per our updated security policy.

To avoid losing access to your account, please update your password now:

🔑 UPDATE PASSWORD:
https://yahoo-accounts.net/password-reset?user={{email}}

Current Password Status:
• Last changed: 6 months ago
• Strength: Weak (needs update)
• 2FA Status: Not enabled

Failure to update your password will result in account lockout.

Thank you for keeping your account secure!

Yahoo Account Services
Automated message - Do not reply`,
        urgencyLevel: "high",
        socialEngineeringTactics: ["urgency", "compliance", "authority"]
    },
    {
        id: "admin-verification",
        name: "Admin Verification Request",
        from: "it-security@yahoo-internal.com",
        fromDisplay: "Yahoo IT Security",
        subject: "[INTERNAL] Admin Access Verification Required - Priority 1",
        body: `Hi {{name}},

As part of our annual security audit, all administrator accounts require immediate re-verification.

Your admin access will be revoked if not verified by end of business today.

Please complete the verification process:

🔐 ADMIN VERIFICATION PORTAL:
https://yahoo-internal.com/admin-verify?id={{email}}&priority=1

Required Information:
• Current admin credentials
• Security token (from your RSA key fob)
• Department authorization code

This is a mandatory security requirement from the CISO office.

Regards,
IT Security Team
Yahoo! Inc.

---
Priority: HIGH
Ticket: IT-SEC-2014-1247
Classification: INTERNAL USE ONLY`,
        urgencyLevel: "critical",
        socialEngineeringTactics: ["authority", "urgency", "insider-knowledge", "compliance"]
    },
    {
        id: "document-share",
        name: "Document Share Notification",
        from: "docs-share@yahoo-drive.io",
        fromDisplay: "Yahoo Drive",
        subject: "{{sender}} shared a document with you: 'Q4 Salary Review.xlsx'",
        body: `{{name}},

{{sender}} (cfo@yahoo.com) has shared a document with you.

📄 Document: Q4 Salary Review.xlsx
📁 Folder: HR / Confidential
🔒 Access: View & Download

Click below to view the document:

📥 VIEW DOCUMENT:
https://yahoo-drive.io/shared/salary-review-q4?access={{email}}

Note: This link expires in 48 hours.

---
Yahoo Drive - Secure File Sharing
This notification was sent because you're listed as a recipient.`,
        urgencyLevel: "medium",
        socialEngineeringTactics: ["curiosity", "greed", "trust"]
    },
    {
        id: "account-suspension",
        name: "Account Suspension Warning",
        from: "abuse@yahoo-trust.org",
        fromDisplay: "Yahoo Trust & Safety",
        subject: "🚨 Final Warning: Your Account Will Be Suspended",
        body: `Dear {{name}},

We have received multiple reports about suspicious activity originating from your Yahoo account.

Violations detected:
❌ Spam emails sent: 1,247
❌ Phishing attempts: 34
❌ Terms of Service violations: 3

Your account is scheduled for PERMANENT SUSPENSION in 24 hours.

If you believe this is an error, please verify your identity immediately:

✅ APPEAL SUSPENSION:
https://yahoo-trust.org/appeal?case={{email}}&ref=ABUSE-2014

If we do not hear from you, your account and all associated data will be permanently deleted.

Yahoo Trust & Safety Team
---
Case Number: ABUSE-2014-89234
Date: ${new Date().toLocaleDateString()}`,
        urgencyLevel: "critical",
        socialEngineeringTactics: ["fear", "urgency", "authority", "threat"]
    }
];

// Victim response templates
export const victimResponses = [
    {
        id: "clicked-link",
        action: "Clicked phishing link",
        delay: 180000, // 3 minutes
        capturedData: ["ip_address", "user_agent", "timestamp"]
    },
    {
        id: "entered-credentials",
        action: "Entered credentials on fake login page",
        delay: 240000, // 4 minutes
        capturedData: ["email", "password", "ip_address", "user_agent"]
    },
    {
        id: "entered-2fa",
        action: "Entered 2FA code",
        delay: 300000, // 5 minutes
        capturedData: ["email", "password", "2fa_code", "ip_address"]
    },
    {
        id: "downloaded-file",
        action: "Downloaded malicious attachment",
        delay: 360000, // 6 minutes
        capturedData: ["email", "ip_address", "download_path"]
    }
];

export default { emailTemplates, victimResponses };
