# FishMart Deployment Guide

This guide covers how to build and deploy the FishMart application for Android and how to deploy the Convex backend.

## Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) 22.13+ (use a supported LTS release)
- [JDK 17](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html) (Required for Android builds)
- [Android Studio](https://developer.android.com/studio) with Android SDK Platform 37 and command-line tools (Expo SDK 58 compiles against API 37 and targets API 36)
- [EAS CLI](https://expo.dev/eas): `npm install -g eas-cli`

## Environment Setup

1. **Expo app**: Use `npx convex dev` to configure `CONVEX_DEPLOYMENT` and `EXPO_PUBLIC_CONVEX_URL` in `.env.local`. The Android `preview` profile in `eas.json` includes the development URL for the standalone test APK. Set `EXPO_PUBLIC_CONVEX_URL` to the production URL in the EAS `production` environment for production builds.
2. **Convex backend**: In the [Convex dashboard](https://dashboard.convex.dev/), select the target deployment and set its [environment variables](https://docs.convex.dev/production/environment-variables): `PAYMONGO_SECRET_KEY`, `PAYMONGO_WEBHOOK_SECRET`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `PASSWORD_RESET_URL_BASE`. Use PayMongo test credentials for development. For production password-reset email, use a verified Resend sender and an app deep link such as `fishmart://forgot-password`. Do not put these backend settings in the EAS app environment.

3. **EAS Login**:
   ```bash
   eas login
   ```

---

## 1. Backend Deployment (Convex)

To deploy the backend functions and schema to your production Convex project:

```bash
npx convex deploy --dry-run --typecheck enable
npx convex deploy --typecheck enable
```

For development, use `npm run convex:dev` instead. To regenerate bindings without deploying, run `npx convex codegen --typecheck enable`.

---

## 2. Android Deployment

### Option A: EAS Build (Cloud - Recommended)
This runs the build on Expo's servers, which is easiest as it handles the environment and signing for you.

**Development Build (for testing)**:
```bash
eas build --profile development --platform android
```

**Production Build (for Play Store)**:
```bash
eas build --profile production --platform android
```

### Option B: Local Android Build (Windows)
*Note: `eas build --local` for Android is not supported natively on Windows (requires WSL). Use Gradle directly.*

#### 1. Prebuild
Generate the Android project from the Expo config. Back up any manual changes in `android/` first: prebuild regenerates that directory by default.
```bash
npx expo prebuild --platform android
```

#### 2. Build Debug APK
This works for local testing on a device/emulator.

```bash
cd android
./gradlew.bat assembleDebug
```
**Output**: `android/app/build/outputs/apk/debug/app-debug.apk`

#### 3. Build Release Bundle (AAB)
For the Google Play Store.

*Note: You must configure Keystores for signing. Using EAS Cloud build is much easier as it manages keys for you. If building locally, you must manually generate a keystore and configure `android/app/build.gradle` signing configs.*

```bash
cd android
./gradlew.bat bundleRelease
```
**Output**: `android/app/build/outputs/bundle/release/app-release.aab`

---

## 3. iOS Deployment

*Local iOS builds require macOS. Expo SDK 58 supports iOS 16.4 and later; the default EAS SDK 58 image uses Xcode 27.1.*

### EAS Cloud Build
```bash
eas build --profile production --platform ios
```

### Local Build (macOS only)
```bash
npx expo run:ios --configuration Release
```

---

## Troubleshooting

### "Unsupported platform, macOS or Linux is required"
If running `eas build --local --platform android` on Windows, you will see this error. Use **Option B (Gradle)** above instead.

### Type Errors during Build
Run `npx tsc --noEmit` before building to catch TypeScript errors that might fail the build process.

### Gradle Issues
If the build is stuck or fails with weird errors:
1. Clean the build:
   ```bash
   cd android
   ./gradlew.bat clean
   ```
2. Re-run the build command.
