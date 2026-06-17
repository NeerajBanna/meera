# Meera AI - Setup & Build Instructions

**Version:** v2.1.0  
**Last Updated:** June 12, 2026

---

## 🚀 Quick Setup (5 Minutes)

### Prerequisites
- Node.js 18+ ([Download](https://nodejs.org))
- npm or pnpm
- Git (optional)

### Installation
```bash
# 1. Extract ZIP
unzip meera-ai-complete-handover.zip
cd meera-ai-v2-native

# 2. Install dependencies
npm install
# or
pnpm install

# 3. Verify setup
npm test

# 4. Start development
npm run dev
```

**Expected Output:**
```
✓ tests/chat.test.ts (19 tests)
Test Files: 1 passed | 1 skipped (2)
Tests: 19 passed | 1 skipped (20)
Duration: 648ms
```

---

## 📋 System Requirements

| Requirement | Minimum | Recommended |
|------------|---------|-------------|
| Node.js | 16.x | 18.x+ |
| npm | 8.x | 9.x+ |
| pnpm | 8.x | 9.12.0 |
| RAM | 4GB | 8GB+ |
| Disk | 2GB | 5GB+ |
| OS | macOS 10.14+ / Windows 10+ / Linux | Latest |

---

## 🔧 Development Setup

### Step 1: Install Node.js
```bash
# macOS (using Homebrew)
brew install node

# Windows (using Chocolatey)
choco install nodejs

# Linux (Ubuntu/Debian)
sudo apt-get install nodejs npm

# Verify installation
node --version  # Should be v18+
npm --version   # Should be 9+
```

### Step 2: Install pnpm (Recommended)
```bash
# Install globally
npm install -g pnpm@9.12.0

# Verify installation
pnpm --version  # Should be 9.12.0
```

### Step 3: Clone/Extract Project
```bash
# Extract ZIP file
unzip meera-ai-complete-handover.zip
cd meera-ai-v2-native

# Or clone from git (if available)
git clone <repository-url>
cd meera-ai-v2-native
```

### Step 4: Install Dependencies
```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install

# Verify installation
npm test
```

---

## 🎯 Development Commands

### Start Development Server
```bash
# Start all services (backend + frontend)
npm run dev

# Or start separately:

# Terminal 1: Backend server
npm run dev:server

# Terminal 2: Metro bundler (web)
npm run dev:metro

# Terminal 3: Run tests
npm test
```

### Available Commands
```bash
# Development
npm run dev              # Start all services
npm run dev:server      # Start backend only
npm run dev:metro       # Start Metro bundler (web)

# Testing
npm test                # Run all tests
npm test -- --watch     # Run tests in watch mode
npm test -- --coverage  # Run with coverage report

# Code Quality
npm run lint            # Run ESLint
npm run format          # Format code with Prettier
npm run check           # TypeScript type checking

# Building
npm run build           # Build for production
npm start               # Start production server

# Mobile
npm run android         # Start on Android emulator
npm run ios             # Start on iOS simulator
npm run qr              # Generate QR code

# Database
npm run db:push         # Push schema to database
npm run db:migrate      # Run migrations
```

---

## 📱 Mobile Development

### Option 1: Expo Go (Easiest)
```bash
# 1. Install Expo Go app on phone
# iOS: https://apps.apple.com/app/expo-go/id982107779
# Android: https://play.google.com/store/apps/details?id=host.exp.exponent

# 2. Start dev server
npm run dev:metro

# 3. Scan QR code with Expo Go app
# Or use: exps://localhost:8081
```

### Option 2: Android Emulator
```bash
# 1. Install Android Studio
# https://developer.android.com/studio

# 2. Create virtual device in Android Studio

# 3. Start emulator
# Open Android Studio → Virtual Device Manager → Start device

# 4. Start dev server
npm run dev:metro

# 5. App will auto-load on emulator
```

### Option 3: iOS Simulator (macOS only)
```bash
# 1. Install Xcode
# From App Store or https://developer.apple.com/xcode

# 2. Start dev server
npm run dev:metro

# 3. Press 'i' to open iOS simulator
```

---

## 🏗️ Building for Production

### Web Build
```bash
# Build for web
npm run build

# Start production server
npm start

# Access at: http://localhost:3000
```

### Android APK Build

#### Prerequisites
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo account
eas login
```

#### Build APK
```bash
# Preview build (for testing)
eas build --platform android --profile preview

# Production build
eas build --platform android --profile production

# Local build (if you have Android SDK)
eas build --platform android --profile preview --local
```

#### Download & Install
```bash
# 1. Check email or EAS dashboard for download link
# 2. Download APK file
# 3. Transfer to Android device
# 4. Open file manager and tap APK to install
# 5. Or use adb:
adb install app-release.apk
```

### iOS Build (macOS only)

#### Prerequisites
```bash
# Install Xcode
# From App Store or https://developer.apple.com/xcode

# Install EAS CLI
npm install -g eas-cli

# Login to Expo account
eas login
```

#### Build IPA
```bash
# Preview build (for testing)
eas build --platform ios --profile preview

# Production build
eas build --platform ios --profile production
```

#### Install on Device
```bash
# 1. Download IPA from EAS dashboard
# 2. Use Xcode to install:
#    - Connect iPhone
#    - Open Xcode
#    - Window → Devices and Simulators
#    - Drag IPA to device

# Or use Apple Configurator 2:
#    - Download from App Store
#    - Connect iPhone
#    - Drag IPA to device
```

---

## 🗄️ Database Setup

### Local Development (SQLite)
```bash
# No setup needed - SQLite is embedded
# Database file: meera-chat.db
```

### Production (PostgreSQL)

#### Install PostgreSQL
```bash
# macOS
brew install postgresql

# Windows
# Download from https://www.postgresql.org/download/windows/

# Linux (Ubuntu)
sudo apt-get install postgresql postgresql-contrib
```

#### Create Database
```bash
# Start PostgreSQL
psql postgres

# Create database
CREATE DATABASE meera_ai;

# Create user
CREATE USER meera WITH PASSWORD 'your_password';

# Grant privileges
ALTER ROLE meera SET client_encoding TO 'utf8';
ALTER ROLE meera SET default_transaction_isolation TO 'read committed';
ALTER ROLE meera SET default_transaction_deferrable TO off;
ALTER ROLE meera SET default_transaction_read_only TO off;
GRANT ALL PRIVILEGES ON DATABASE meera_ai TO meera;

# Exit
\q
```

#### Configure Connection
```bash
# Set environment variable
export DATABASE_URL="postgresql://meera:your_password@localhost:5432/meera_ai"

# Or create .env file
echo "DATABASE_URL=postgresql://meera:your_password@localhost:5432/meera_ai" > .env
```

#### Run Migrations
```bash
# Push schema
npm run db:push

# Run migrations
npm run db:migrate
```

---

## 🔐 Environment Configuration

### Create .env File
```bash
# Copy template
cp .env.example .env

# Edit with your values
nano .env
```

### Environment Variables
```env
# Backend
NODE_ENV=development
PORT=3000

# Database (optional)
DATABASE_URL=postgresql://user:password@localhost:5432/meera_ai

# Expo
EXPO_PORT=8081

# API
EXPO_PUBLIC_API_URL=http://localhost:3000

# Optional: Cloud Services
FIREBASE_API_KEY=your_key
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
```

---

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Run Specific Test
```bash
npm test -- chat.test.ts
```

### Run with Coverage
```bash
npm test -- --coverage
```

### Watch Mode
```bash
npm test -- --watch
```

### Expected Output
```
Test Files:  1 passed | 1 skipped (2)
Tests:       19 passed | 1 skipped (20)
Duration:    648ms
```

---

## 🐛 Troubleshooting

### Issue: Dependencies won't install
```bash
# Solution 1: Clear cache
npm cache clean --force
rm -rf node_modules pnpm-lock.yaml

# Solution 2: Reinstall
npm install

# Solution 3: Use different registry
npm config set registry https://registry.npmjs.org/
npm install
```

### Issue: Dev server won't start
```bash
# Solution 1: Clear Expo cache
npm run dev -- --clear

# Solution 2: Kill existing process
lsof -i :8081
kill -9 <PID>

# Solution 3: Use different port
EXPO_PORT=8082 npm run dev:metro
```

### Issue: Tests failing
```bash
# Solution 1: Clear cache
npm test -- --clearCache

# Solution 2: Reinstall dependencies
rm -rf node_modules
npm install

# Solution 3: Check Node version
node --version  # Should be 18+
```

### Issue: TypeScript errors
```bash
# Check for errors
npm run check

# Fix errors
npm run format
npm run lint -- --fix
```

---

## 📦 Project Structure

```
meera-ai-v2-native/
├── app/                    # Expo Router screens
│   ├── (tabs)/
│   │   ├── index.tsx       # Main chat screen
│   │   ├── tasks.tsx
│   │   └── settings.tsx
│   ├── _layout.tsx
│   └── oauth/
├── components/             # Reusable components
│   ├── screen-container.tsx
│   ├── themed-view.tsx
│   └── ui/
├── hooks/                  # Custom React hooks
│   ├── use-colors.ts
│   ├── use-color-scheme.ts
│   └── use-auth.ts
├── lib/                    # Utilities and helpers
│   ├── trpc.ts
│   ├── utils.ts
│   └── _core/
├── server/                 # Backend code
│   ├── _core/
│   │   ├── index.ts
│   │   ├── smartAiRouter.ts
│   │   └── ...
│   └── routers.ts
├── assets/                 # Images and fonts
│   └── images/
├── tests/                  # Test files
│   ├── chat.test.ts
│   └── auth.logout.test.ts
├── app.config.ts           # Expo configuration
├── eas.json                # EAS build config
├── tailwind.config.js      # Tailwind CSS config
├── tsconfig.json           # TypeScript config
├── package.json            # Dependencies
└── README.md               # Project documentation
```

---

## 🚀 Deployment Checklist

### Before Building
- [ ] All tests passing
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Code formatted
- [ ] Version updated
- [ ] Changelog updated

### Building
- [ ] Run `npm run build`
- [ ] Verify build succeeds
- [ ] Check bundle size
- [ ] Test on real devices

### Deploying
- [ ] Create APK/IPA
- [ ] Test on multiple devices
- [ ] Verify all features work
- [ ] Check performance
- [ ] Submit to app stores

---

## 📞 Support

### Getting Help
1. Check documentation in project
2. Review test files for examples
3. Check console for error messages
4. Search GitHub issues
5. Ask in community forums

### Useful Resources
- [Expo Documentation](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [tRPC Documentation](https://trpc.io)
- [NativeWind Docs](https://www.nativewind.dev)

---

## ✅ Setup Verification

Run this command to verify everything is set up correctly:

```bash
# Run verification script
npm test && npm run check && npm run lint
```

**Expected Output:**
```
✓ All tests passing
✓ No TypeScript errors
✓ No linting errors
✓ Setup complete!
```

---

**Status:** ✅ READY FOR DEVELOPMENT  
**Last Updated:** June 12, 2026
