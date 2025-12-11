# Yükleme (Deployment) Təlimatı

Bu layihə **Node.js**, **Express** və **Socket.IO** istifadə edir. Həmçinin, hücum simulyasiyaları üçün məlumatları **RAM-da (yaddaşda)** saxlayır.

Buna görə də, **Vercel** kimi "Serverless" platformalar bu layihə üçün **uyğun deyil**. 
- Vercel-də Socket.IO stabil işləməyəcək.
- Hər dəfə server yenilənəndə bütün simulyasiya məlumatları silinəcək.

Bunun əvəzinə, **Render.com** və ya **Railway.app** istifadə etməyi məsləhət görürük. Bu platformalar Node.js serverlərini 24/7 işlədə bilir.

## 🚀 Render.com-da Yükəmə (Pulsuz)

Ən rahat və pulsuz üsul **Render** istifadə etməkdir:

### Addım 1: GitHub-a Yükləyin
1. Bu layihəni öz GitHub hesabınızda bir repository-yə yükləyin.
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   # GitHub repository URL-nizi əlavə edin:
   git remote add origin https://github.com/SizinUser/Yahoo-Simulator.git
   git push -u origin main
   ```

### Addım 2: Render Hesabı Açın
1. [dashboard.render.com](https://dashboard.render.com) ünvanına gedin.
2. GitHub hesabınızla daxil olun.

### Addım 3: "Web Service" Yaradın
1. **"New +"** düyməsinə basın və **"Web Service"** seçin.
2. GitHub repository-nizi seçin.
3. Aşağıdakı tənzimləmələri daxil edin:
   - **Name:** `yahoo-simulator` (və ya istədiyiniz ad)
   - **Region:** Frankfurt (və ya sizə yaxın olan)
   - **Branch:** `main`
   - **Runtime:** `Node`
   - **Build Command:** `npm install && npm run build:css`
   - **Start Command:** `node server.js`
   - **Instance Type:** `Free`

4. **"Create Web Service"** düyməsinə basın.

### Addım 4: Tamamlandı!
Render layihəni build edib işə salacaq. Bir neçə dəqiqə sonra sizə bir URL veriləcək (məsələn: `https://yahoo-simulator.onrender.com`).

---

## ⚠️ Vercel Haqqında Qeyd
Əgər mütləq **Vercel** istifadə etmək istəyirsinizsə, layihənin backend hissəsi (server.js) işləməyəcək. Yalnız HTML/CSS görünəcək, amma:
- Hücum simulyasiyaları işləməyəcək
- Terminal komandaları cavab verməyəcək
- Email göndərilməyəcək

Bu səbəbdən **Render** tövsiyə olunur.
