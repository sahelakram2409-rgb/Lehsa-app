#!/bin/bash

# Lehsa App APK Build Script
# This script helps convert the web app to APK using various methods

echo "=== Lehsa App APK Build Script ==="
echo "Choose your preferred method:"
echo "1. Create PWA package for online APK builders"
echo "2. Create Cordova project"
echo "3. Create Capacitor project"
echo "4. Create manual Android project package"
echo "5. Build web app (already done)"

read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        echo "Creating PWA package..."
        # Create a clean PWA package
        mkdir -p ../lehsa-pwa-package
        cp -r dist/* ../lehsa-pwa-package/
        
        # Create PWA manifest
        cat > ../lehsa-pwa-package/manifest.json << EOF
{
  "name": "Lehsa: AI Mental Wellness Companion",
  "short_name": "Lehsa",
  "description": "A premium, compassionate, privacy-first mobile app that acts as a holistic ecosystem for self-reflection, emotional support, and personal growth.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#667eea",
  "theme_color": "#764ba2",
  "orientation": "portrait",
  "icons": [
    {
      "src": "icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
EOF
        
        echo "PWA package created in ../lehsa-pwa-package/"
        echo "Upload this folder to PWABuilder.com to create APK"
        ;;
        
    2)
        echo "Creating Cordova project..."
        # Check if cordova is installed
        if ! command -v cordova &> /dev/null; then
            echo "Installing Cordova..."
            npm install -g cordova
        fi
        
        cordova create lehsa-cordova com.lehsa.app "Lehsa App"
        cd lehsa-cordova
        cordova platform add android
        cp -r ../dist/* www/
        echo "Cordova project created in lehsa-cordova/"
        echo "Run 'cordova build android' to build APK"
        ;;
        
    3)
        echo "Creating Capacitor project..."
        # Check if capacitor is installed
        if ! command -v npx &> /dev/null; then
            echo "npx not found. Please install Node.js with npx support."
            exit 1
        fi
        
        npm install @capacitor/core @capacitor/cli @capacitor/android
        npx cap init "Lehsa App" "com.lehsa.app"
        npx cap add android
        npx cap copy
        npx cap open android
        echo "Capacitor project created!"
        ;;
        
    4)
        echo "Creating Android project package..."
        # The android-project folder is already created
        echo "Android project is ready in android-project/"
        echo "Open in Android Studio and build APK"
        ;;
        
    5)
        echo "Building web app..."
        npm run build
        echo "Web app built successfully in dist/"
        ;;
        
    *)
        echo "Invalid choice. Please select 1-5."
        ;;
esac

echo "=== Build script completed ==="