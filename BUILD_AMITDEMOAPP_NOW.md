# 🚀 Build AmitDemoApp APK - Quick Reference

## One-Command APK Build

```bash
cd /c/Users/amity/Downloads/ReactApp/DemoApp/frontend/android
./gradlew assembleRelease
```

**APK Output Location:**
```
/c/Users/amity/Downloads/ReactApp/DemoApp/frontend/android/app/build/outputs/apk/release/app-release.apk
```

## Complete Setup & Build (Step-by-Step)

### Step 1: Navigate to Frontend Directory
```bash
cd /c/Users/amity/Downloads/ReactApp/DemoApp/frontend
```

### Step 2: Ensure Dependencies Installed
```bash
npm install --legacy-peer-deps
```

### Step 3: Build Release APK
```bash
cd android
./gradlew assembleRelease
```

### Step 4: Verify APK Built Successfully
```bash
ls -lh app/build/outputs/apk/release/app-release.apk
```

## Install on Device/Emulator

### Prerequisites
- Device/Emulator connected via USB
- ADB installed and in PATH
- Device has USB debugging enabled

### Install Command
```bash
adb install -r app/build/outputs/apk/release/app-release.apk
```

### Launch App
```bash
adb shell am start -n com.procureflow/.MainActivity
```

## Start Backend Server (Required)

### Terminal 2: Start Backend
```bash
cd /c/Users/amity/Downloads/ReactApp/DemoApp/backend
npm run dev
```

**Expected Output:**
```
ProcureFlow Mock API Server running on http://localhost:3000
API available at http://localhost:3000/api
```

## Test App with Demo Credentials

### Login with Employee Account
- **Username:** employee
- **Password:** employee123

### Login with Manager Account
- **Username:** manager
- **Password:** manager123

### Login with Admin Account
- **Username:** admin
- **Password:** admin123

## APK Details

| Property | Value |
|----------|-------|
| **File Name** | app-release.apk |
| **Location** | `frontend/android/app/build/outputs/apk/release/` |
| **Package Name** | com.procureflow |
| **App Name** | ProcureFlow |
| **Version** | 1.0.0 |
| **Min SDK** | 21 (Android 5.0) |
| **Target SDK** | 34 (Android 14) |
| **Size** | ~50-80 MB |
| **Signing** | Release key (amitdemoapp) |

## Troubleshooting Build Issues

### Issue: Gradle not found
```bash
# Ensure you're in the android directory
cd frontend/android

# Try alternative gradle command
gradle assembleRelease
```

### Issue: Build tools not installed
```bash
# Install missing tools
sdkmanager "build-tools;34.0.0"
sdkmanager "platforms;android-34"
```

### Issue: Signing key error
```bash
# Verify keystore
cd app
keytool -list -v -keystore amitdemoapp.keystore -storepass AmitDemo@123
```

### Issue: Clean build needed
```bash
./gradlew clean
./gradlew assembleRelease
```

## Verify Installation

### After Install, Check Logcat
```bash
adb logcat | grep ProcureFlow
```

### Expected Logs
```
[ProcureFlow] Application initialized
[WalkMe] SDK ready for tracking
[API] Connected to backend server
```

## Device Configuration for Backend

### For Emulator (Automatic)
- Emulator automatically routes to `http://10.0.2.2:3000`
- No changes needed

### For Physical Device
Edit: `frontend/src/services/apiClient.ts`

```typescript
const API_BASE_URL = 'http://YOUR_COMPUTER_IP:3000/api';
```

Example:
```typescript
const API_BASE_URL = 'http://192.168.1.100:3000/api';
```

Then rebuild APK:
```bash
./gradlew assembleRelease
```

## APK Distribution

### Share APK File
```bash
# Copy to shared location
cp app/build/outputs/apk/release/app-release.apk ~/Desktop/AmitDemoApp.apk

# Or directly share for installation
adb install -r app/build/outputs/apk/release/app-release.apk
```

### Rename APK
```bash
cd app/build/outputs/apk/release
mv app-release.apk AmitDemoApp-v1.0.0.apk
```

## Build Times

| Operation | Estimated Time |
|-----------|-----------------|
| First build | 3-5 minutes |
| Subsequent builds | 1-2 minutes |
| Clean build | 5-7 minutes |
| Installation | 30-60 seconds |

## Success Criteria

✅ APK file created in `app/build/outputs/apk/release/`  
✅ App installs without errors  
✅ App launches successfully  
✅ Login screen appears  
✅ Can log in with demo credentials  
✅ Dashboard loads with mock data  
✅ Backend API connection successful

## Quick Diagnostic Commands

```bash
# Check Android SDK
android --version

# Check Gradle
gradle --version

# List connected devices
adb devices

# View app logs
adb logcat | grep "ProcureFlow\|API\|WalkMe"

# Check APK size
ls -lh frontend/android/app/build/outputs/apk/release/app-release.apk

# Verify app installation
adb shell pm list packages | grep procureflow

# View app version
adb shell dumpsys package com.procureflow | grep versionName
```

## Files Ready for APK Build

✅ `android/build.gradle` - Top-level configuration  
✅ `app/build.gradle` - App-level configuration with signing  
✅ `gradle.properties` - Gradle settings  
✅ `settings.gradle` - Settings configuration  
✅ `app/amitdemoapp.keystore` - Release signing certificate  
✅ `app/proguard-rules.pro` - Code obfuscation  
✅ `AndroidManifest.xml` - Manifest file  
✅ `MainActivity.java` - Entry activity  
✅ `ProcureFlowApplication.java` - Application class  
✅ `values/strings.xml` - String resources  
✅ `values/colors.xml` - Color resources  
✅ `values/styles.xml` - Style definitions  

## Complete Documentation

- **README.md** - Full project documentation
- **ARCHITECTURE.md** - System design
- **WALKME_SETUP.md** - WalkMe integration
- **APK_BUILD_GUIDE.md** - Detailed build instructions
- **QUICKSTART.md** - Quick start guide
- **AMITDEMOAPP_SUMMARY.md** - Project summary

---

**Ready to build?**

```bash
cd /c/Users/amity/Downloads/ReactApp/DemoApp/frontend/android
./gradlew assembleRelease
```

✅ **AmitDemoApp APK will be ready in 3-5 minutes!**
