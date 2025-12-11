# Yahoo Data Breach Simulator

**Professional Cybersecurity Education Platform**

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-18%2B-brightgreen)

## ⚠️ XƏBƏRDARLIQ / WARNING

> **Bu platform YALNIZ TƏHSİL MƏQSƏDLİDİR!**
> 
> Burada göstərilən texnikalardan real sistemlərə qarşı istifadə etmək **QANUNSUZdur** və ciddi cəza ilə nəticələnə bilər.
> 
> - Azərbaycan Cinayət Məcəlləsi (Maddə 271-272)
> - ABŞ Computer Fraud and Abuse Act (CFAA)
> - Avropa GDPR və NIS Directive

---

## 📋 Təsvir

Bu platform 2013-2014-cü illərdə Yahoo-ya qarşı həyata keçirilmiş **tarixdəki ən böyük məlumat sızıntısını** interaktiv şəkildə simulyasiya edir:

- **3 milyard** istifadəçi hesabı kompromit edilmişdir
- **2.8 TB** məlumat oğurlanmışdır
- Hücum **2 il sonra** aşkarlanmışdır

### Simulyasiya Modulları

1. **🍪 Forged Cookie Attack** - MD5 zəifliyindən istifadə edərək session hijacking
2. **📧 Spear-Phishing Attack** - Sosial mühəndislik ilə admin credentials oğurlanması
3. **💻 Backdoor Installation** - FTP backdoor ilə data exfiltration

---

## 🛠️ Texnologiya Stack

| Komponent | Texnologiya |
|-----------|-------------|
| **Frontend** | HTML5, Tailwind CSS 3.4, JavaScript ES6+ |
| **Backend** | Node.js 18+, Express.js 4.18 |
| **Real-time** | Socket.IO 4.7 |
| **Database** | SQLite3 (better-sqlite3) |
| **Terminal** | xterm.js |

---

## 🚀 Quraşdırma

### Tələblər

- Node.js 18+ 
- npm 9+
- Modern browser (Chrome, Firefox, Edge)

### Addımlar

```bash
# 1. Layihə qovluğuna keçin
cd yahoo-breach-simulator

# 2. Dependencies yükləyin
npm install

# 3. Tailwind CSS build edin
npm run build:css

# 4. Serveri başladın
npm run dev

# 5. Browserdə açın
http://localhost:3000
```

---

## 📂 Layihə Strukturu

```
yahoo-breach-simulator/
├── index.html              # Ana səhifə
├── server.js               # Express + Socket.IO server
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind konfiqurasiyası
│
├── css/
│   └── styles.css          # Compiled Tailwind CSS
│
├── js/
│   ├── app.js              # Ana application
│   ├── cookie-attack.js    # Cookie simulation
│   ├── phishing-attack.js  # Phishing simulation
│   └── backdoor-attack.js  # Backdoor simulation
│
├── pages/
│   ├── cookie-attack.html
│   ├── phishing-attack.html
│   └── backdoor-attack.html
│
└── src/
    ├── routes/             # API endpoints
    ├── services/           # Business logic
    ├── data/               # Fake data
    └── utils/              # Utilities
```

---

## 🎮 İstifadə

### 1. Forged Cookie Attack

1. Ana səhifədən "Forged Cookie" seçin
2. Network trafikini izləyin
3. Cookie strukturunu analiz edin
4. Admin ID ilə saxta cookie yaradın
5. Admin panelə giriş əldə edin

### 2. Spear-Phishing Attack

1. Hədəf admin seçin
2. Email template seçin
3. Phishing email göndərin
4. Qurban cavabını izləyin
5. Credentials əldə edin

### 3. Backdoor Attack

1. Simulyasiyanı başladın
2. SSH connection izləyin
3. Database discovery
4. Backdoor quraşdırma
5. Data exfiltration progress

---

## 📡 API Endpoints

| Method | Endpoint | Təsvir |
|--------|----------|--------|
| GET | `/api/users` | Saxta user listı |
| POST | `/api/attack/start` | Hücum sessiyası başlat |
| POST | `/api/attack/log` | Hücum addımını log et |
| POST | `/api/cookie/forge` | Saxta cookie yarat |
| GET | `/api/simulation/terminal/commands` | Terminal komandaları |

---

## 🔧 Konfiqurasiya

### Port Dəyişdirmə

```javascript
// server.js
const PORT = process.env.PORT || 3000;
```

### Speed Control

Backdoor simulyasiyasında sürət 1x-5x arasında dəyişdirilə bilər.

---

## 📚 Əlavə Resurslar

### Öyrənmə Materialları

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [TryHackMe](https://tryhackme.com)

### Sertifikasiyalar

- CEH (Certified Ethical Hacker)
- OSCP (Offensive Security Certified Professional)
- Security+

---

## 📄 Lisenziya

MIT License - Təfsilatlar üçün [LICENSE.txt](LICENSE.txt) faylına baxın.

---

## 👥 Əlaqə

Bu layihə təhsil məqsədlidir. Suallar üçün GitHub Issues istifadə edin.

---

**⚡ Yahoo Breach Simulator - Professional Cybersecurity Education Platform**
