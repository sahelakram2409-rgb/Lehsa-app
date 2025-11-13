# 🚀 GitHub Pages Setup for PWA Builder

## 📝 Step-by-Step GitHub Pages Deployment

### Step 1: Push to GitHub Repository
```bash
# Navigate to your lehsa-app directory
cd lehsa-app

# Initialize git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial PWA setup for Lehsa wellness app"

# Create main branch
git branch -M main

# Add your GitHub repository (replace with your actual repo URL)
git remote add origin https://github.com/yourusername/lehsa-app.git

# Push to GitHub
git push -u origin main
```

### Step 2: Enable GitHub Pages
1. **Go to your GitHub repository**
2. **Click "Settings" tab**
3. **Scroll down to "Pages"** in the left sidebar
4. **Select source:**
   - **Source:** Deploy from a branch
   - **Branch:** main (or master)
   - **Folder:** / (root) - for repository files
   - **OR /dist** - if you want to deploy just the built files

### Step 3: Get Your GitHub Pages URL
After enabling GitHub Pages, your URL will be:
```
https://yourusername.github.io/lehsa-app
```

### Step 4: Configure PWA Manifest
Update your `manifest.json` with the correct GitHub Pages URL:
```json
{
  "start_url": "https://yourusername.github.io/lehsa-app/",
  "scope": "https://yourusername.github.io/lehsa-app/",
  "launch_url": "https://yourusername.github.io/lehsa-app"
}
```

### Step 5: Use in PWA Builder
In PWA Builder, enter:
```
Launch URL: https://yourusername.github.io/lehsa-app
Scope URL: https://yourusername.github.io/lehsa-app
```

## 🎯 URL Format Options

### Option A: Root Repository Deploy
If you deploy from root:
```
Repository: https://github.com/yourusername/lehsa-app
Pages URL: https://yourusername.github.io/lehsa-app
Files: All files in root directory
```

### Option B: Dist Folder Deploy (Recommended)
If you deploy from `/dist` folder:
```
Repository: https://github.com/yourusername/lehsa-app
Pages URL: https://yourusername.github.io/lehsa-app
Files: Only files in /dist folder
```

## 📝 PWA Builder URL Format

**For GitHub Pages, use exactly:**
```
https://[your-username].github.io/[repository-name]
```

**Example:**
```
https://johndoe.github.io/lehsa-app
```

## ✅ Verification Steps

1. **Test your GitHub Pages URL:**
   - Open: `https://yourusername.github.io/lehsa-app`
   - Check if PWA works (install icon in browser)
   - Verify manifest.json loads: `https://yourusername.github.io/lehsa-app/manifest.json`

2. **PWA Requirements Check:**
   - HTTPS (GitHub Pages provides this automatically)
   - Valid manifest.json
   - Service worker registered
   - Icons present

## 🔄 Important Notes

- **Deploy Delay:** GitHub Pages may take 5-10 minutes to deploy
- **URL Updates:** If you change repository name, URL changes
- **Branches:** Only `main` or `master` branch works for Pages
- **HTTPS:** Automatically provided by GitHub Pages

## 🎯 PWA Builder Configuration

Once GitHub Pages is set up:
```
Launch URL: https://yourusername.github.io/lehsa-app
Scope URL: https://yourusername.github.io/lehsa-app
Background Color: #f97316
Theme Color: #f97316
Package ID: com.lehsa.app
```

Ready for APK generation!