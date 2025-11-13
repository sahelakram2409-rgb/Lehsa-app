# 🎯 Exact URL Format for PWA Builder

## 📍 **Your GitHub Pages URL Format:**

```
https://yourusername.github.io/lehsa-app
```

**Replace:**
- `yourusername` → Your actual GitHub username
- `lehsa-app` → Your repository name

## 🚀 **Step-by-Step Process:**

### 1. **Create GitHub Repository:**
   - Repository name: `lehsa-app` (or your preferred name)
   - Make it public
   - Don't initialize with README (we already have files)

### 2. **Upload Your Files:**
   ```bash
   cd lehsa-app
   git init
   git add .
   git commit -m "PWA-ready Lehsa app"
   git branch -M main
   git remote add origin https://github.com/yourusername/lehsa-app.git
   git push -u origin main
   ```

### 3. **Enable GitHub Pages:**
   - Go to your repository → **Settings**
   - Scroll to **Pages** in left sidebar
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
   - Click **Save**

### 4. **Wait for Deployment:**
   - GitHub will show: "Your site is published at:"
   - URL will be: `https://yourusername.github.io/lehsa-app`

### 5. **Test Your PWA:**
   - Open: `https://yourusername.github.io/lehsa-app`
   - Check if you see the install icon in Chrome
   - Try installing as PWA

### 6. **Use in PWA Builder:**
   ```
   Launch URL: https://yourusername.github.io/lehsa-app
   Scope URL: https://yourusername.github.io/lehsa-app
   Package ID: com.lehsa.app
   ```

## ✅ **PWA Builder Form Filled:**

```
Package Information:
├── Package ID: com.lehsa.app
├── App Name: Lehsa
├── Description: AI Mental Wellness Companion

Visual Assets:
├── Icon: Upload icon-512.png
├── 512x512px PNG format

App Configuration:
├── Launch URL: https://yourusername.github.io/lehsa-app
├── Scope URL: https://yourusername.github.io/lehsa-app
├── Background Color: #f97316
├── Theme Color: #f97316
├── Display: standalone
└── Orientation: portrait

Publisher:
└── Your Name/Company
```

## 🔄 **Expected Result:**

After PWA Builder processes your URL:
- ✅ APK file download
- ✅ TWA (Trusted Web Activity) package
- ✅ Ready for Android installation
- ✅ Auto-updates from GitHub Pages

**Your GitHub URL will be exactly: `https://yourusername.github.io/lehsa-app`**