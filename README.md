# Lehsa: AI Mental Wellness Companion

## App Overview
Lehsa is a premium AI Mental Wellness Companion that acts as a holistic ecosystem for self-reflection, emotional support, and personal growth. Built with React and designed with a Zen Minimalism aesthetic, the app provides a reliable and non-judgmental user experience.

## Features
- **AI-Powered Journal Reflection**: Write journal entries and receive thoughtful insights from Lehsa, the AI companion
- **Goal Tracking with Streaks**: Set and track daily or one-time goals with visual progress indicators
- **Guided Meditation**: Breathing exercises with visual orb guidance
- **Music Therapy**: Ambient sounds with background visuals for relaxation
- **AI Chat Support**: Chat with Lehsa, your supportive AI wellness companion
- **Multi-Theme Support**: 8 different visual themes (Day, Forest, Sunset, Night, Cosmic, Ocean, Starlight, Sunrise)
- **Analytics Tracking**: Comprehensive user action tracking for insights
- **Offline-First**: Works entirely offline with local data storage

## Project Structure
```
lehsa-app/
├── dist/                    # Built web application (ready for APK)
├── src/                     # Source code
│   ├── components/          # React components
│   ├── screens/            # App screens
│   ├── context/            # State management
│   ├── types/              # TypeScript definitions
│   └── services/           # AI service integrations
├── android-project/        # Android project structure
└── package.json            # Dependencies and scripts
```

## Conversion to APK

### Option 1: Online APK Builder (Recommended)
1. **Upload to GitHub**: Create a repository with the `dist/` folder contents
2. **Use PWABuilder**:
   - Go to https://www.pwabuilder.com
   - Enter your GitHub repository URL
   - Download the generated APK

3. **Use WebViewGold**:
   - Go to https://webviewgold.com
   - Upload your web app or provide the URL
   - Generate APK with custom branding

### Option 2: Manual Android Studio Setup
1. **Open Android Studio** and import the `android-project/` folder
2. **Install Android SDK** if not already installed
3. **Build APK**: 
   - Go to Build → Generate Signed Bundle/APK
   - Choose APK
   - Create or use existing keystore
   - Build the APK

### Option 3: Capacitor (Advanced)
1. **Install Capacitor**:
   ```bash
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap init
   npx cap add android
   npx cap copy
   npx cap open android
   ```
2. **Build in Android Studio**

## Technical Details
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom themes
- **State Management**: React Context API
- **Data Storage**: localStorage (offline-first)
- **AI Integration**: Google Generative AI (Gemini)
- **Target SDK**: Android API 33 (Android 13)
- **Minimum SDK**: Android API 21 (Android 5.0)

## Dependencies
- React 18.2.0
- Google Generative AI (for AI features)
- Tailwind CSS (for styling)
- Vite (build tool)

## APK Features
- **Full-screen web app** experience
- **Offline functionality** (data stored locally)
- **Push notifications** support (for goal reminders)
- **File system access** (for media uploads)
- **No internet required** for core features

## App Icon
The app uses a custom "L" logo with a gradient background (purple to blue). Icon files are located in `android-project/app/src/main/res/mipmap*/`

## Customization
- **App Name**: Edit in `android-project/app/src/main/res/values/strings.xml`
- **App Package ID**: Edit in `android-project/app/build.gradle`
- **App Icon**: Replace files in `android-project/app/src/main/res/mipmap*/`
- **Colors**: Edit in `android-project/app/src/main/res/values/colors.xml`

## Build Output
The final built web application is in the `dist/` folder and includes:
- `index.html` - Main HTML file
- `assets/` - JavaScript and CSS bundles
- All static assets

## Security Notes
- The app works entirely offline
- No sensitive data is transmitted
- All user data is stored locally
- AI features require an API key for enhanced responses (fallback responses available offline)

## Support
For issues or questions, refer to the source code documentation or create an issue in the project repository.