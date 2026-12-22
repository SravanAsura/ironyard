# IronYard Deployment Guide

## Overview
This guide covers deploying IronYard to production across iOS, Android, and Web platforms using Expo Application Services (EAS).

**Note**: This document has been updated to reflect the current deployment configuration.

## Prerequisites

### Accounts Required
- **Expo Account**: [expo.dev](https://expo.dev)
- **Apple Developer Account**: $99/year (for iOS App Store)
- **Google Play Console**: $25 one-time (for Android Play Store)
- **Firebase Project**: For web push notifications
- **Sentry Account**: For error tracking (optional)

### Tools Installation
```bash
# Install EAS CLI globally
npm install -g eas-cli

# Login to Expo
eas login

# Configure project
eas build:configure
```

## Environment Setup

### 1. Environment Variables
Copy `.env.example` to `.env` and fill in all values:

```bash
cp .env.example .env
```

Required variables:
- `EXPO_PUBLIC_API_URL` - Backend API endpoint
- `EXPO_PUBLIC_WS_URL` - WebSocket endpoint
- `EXPO_PUBLIC_MAPS_API_KEY` - Google Maps API key
- `EXPO_PUBLIC_RAZORPAY_KEY_ID` - Razorpay publishable key
- `EXPO_PUBLIC_SENTRY_DSN` - Sentry DSN (optional)

### 2. EAS Secrets
Set sensitive values as EAS secrets (not in code):

```bash
# Razorpay secret key
eas secret:create --scope project --name RAZORPAY_KEY_SECRET --value "your_secret"

# Database URL
eas secret:create --scope project --name DATABASE_URL --value "postgresql://..."

# Email/SMS credentials
eas secret:create --scope project --name SENDGRID_API_KEY --value "your_key"
eas secret:create --scope project --name TWILIO_AUTH_TOKEN --value "your_token"

# KYC provider
eas secret:create --scope project --name KYC_PROVIDER_API_KEY --value "your_key"
eas secret:create --scope project --name KYC_PROVIDER_SECRET --value "your_secret"

# App Store Connect
eas secret:create --scope project --name APP_STORE_CONNECT_API_KEY --value "base64_encoded_key"
eas secret:create --scope project --name APP_STORE_CONNECT_API_KEY_ID --value "your_key_id"
eas secret:create --scope project --name APP_STORE_CONNECT_API_KEY_ISSUER --value "your_issuer_id"

# Google Play
eas secret:create --scope project --name GOOGLE_PLAY_SERVICE_ACCOUNT --value "base64_encoded_json"
```

### 3. App Store Credentials
```bash
# iOS - Configure credentials
eas credentials

# Android - Configure credentials
eas credentials
```

## Building

### Development Builds
```bash
# iOS Simulator
eas build --profile development --platform ios

# Android (APK for testing)
eas build --profile development --platform android

# Both platforms
eas build --profile development --platform all
```

### Preview Builds (Internal Testing)
```bash
# iOS TestFlight / Android APK
eas build --profile preview --platform all
```

### Production Builds
```bash
# iOS App Store (IPA)
eas build --profile production --platform ios

# Android Play Store (AAB)
eas build --profile production --platform android

# Web (Static export)
eas build --profile production-web --platform web

# All platforms
eas build --profile production --platform all
```

## Submitting to Stores

### iOS App Store
```bash
# Submit to TestFlight
eas submit --platform ios --latest

# Submit to App Store
eas submit --platform ios --latest --track production
```

### Google Play Store
```bash
# Submit to Internal Testing
eas submit --platform android --latest

# Submit to Production
eas submit --platform android --latest --track production
```

### Web Deployment
```bash
# Deploy to Expo hosting
eas build --profile production-web --platform web
# Then deploy the output from the build artifacts

# Or deploy to Vercel/Netlify
npx expo export --platform web
# Deploy the `dist` folder to Vercel/Netlify
```

## Build Profiles Explained

| Profile | Use Case | Distribution | Credentials |
|---------|----------|--------------|-------------|
| `development` | Local testing, dev clients | Internal | Auto-generated |
| `preview` | Internal QA, stakeholder demos | Internal | Stored in EAS |
| `production` | App Store / Play Store release | Store | Stored in EAS |
| `production-web` | Web deployment | Static hosting | N/A |

## Version Management

### Automatic Versioning
The `production` profile has `autoIncrement: true` which automatically increments:
- iOS: `buildNumber`
- Android: `versionCode`

### Manual Version Bump
```bash
# Update version in app.config.js
# Then rebuild
eas build --profile production --platform all
```

## Platform-Specific Configurations

### iOS
- **Bundle ID**: `com.ironyard.app` (production)
- **Minimum iOS**: 15.0
- **Architectures**: arm64
- **Frameworks**: Static linking enabled

### Android
- **Package**: `com.ironyard.app` (production)
- **Min SDK**: 24 (Android 7.0)
- **Target SDK**: 34 (Android 14)
- **Architectures**: arm64-v8a, armeabi-v7a
- **ProGuard**: Enabled for release
- **R8**: Enabled for release

### Web
- **Output**: Static export
- **Bundler**: Metro
- **PWA**: Not configured (add if needed)
- **Firebase**: Configured for push notifications

## CI/CD Integration

### GitHub Actions Example
```yaml
# .github/workflows/build.yml
name: Build and Deploy

on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Install EAS CLI
        run: npm install -g eas-cli
      
      - name: Login to Expo
        run: eas login --token ${{ secrets.EXPO_TOKEN }}
      
      - name: Build production
        run: eas build --profile production --platform all --non-interactive --no-wait
      
      - name: Wait for builds
        run: eas build:wait --platform all
      
      - name: Submit to stores
        if: github.ref == 'refs/heads/main'
        run: |
          eas submit --platform ios --latest --non-interactive
          eas submit --platform android --latest --non-interactive
```

### Required GitHub Secrets
- `EXPO_TOKEN` - From `eas token:create`
- `APP_STORE_CONNECT_API_KEY` - Base64 encoded .p8 file
- `APP_STORE_CONNECT_API_KEY_ID`
- `APP_STORE_CONNECT_API_KEY_ISSUER`
- `GOOGLE_PLAY_SERVICE_ACCOUNT` - Base64 encoded service account JSON

## Monitoring & Analytics

### Sentry Setup
```bash
# Install Sentry
npx expo install @sentry/react-native

# Configure in app.config.js extra.sentryDsn
```

### Analytics (Mixpanel/Amplitude)
```bash
# Mixpanel
npx expo install mixpanel-react-native

# Amplitude
npx expo install @amplitude/analytics-react-native
```

## Troubleshooting

### Common Build Issues

**iOS Build Fails - Provisioning Profile**
```bash
# Reset credentials
eas credentials --platform ios
# Select "Remove all credentials" then reconfigure
```

**Android Build Fails - Keystore**
```bash
# Generate new keystore
eas credentials --platform android
# Select "Generate new keystore"
```

**Web Build Fails - Module Resolution**
```bash
# Clear cache
npx expo start -c
# Or
rm -rf node_modules && npm install
```

### Metro Bundler Issues
```bash
# Reset Metro cache
npx expo start -c

# Or full reset
rm -rf .expo && npx expo start -c
```

### EAS Build Timeout
```bash
# Increase timeout
eas build --profile production --platform ios --timeout 60m
```

## Rollback Strategy

### Store Rollbacks
- **iOS**: Use App Store Connect to remove build from sale
- **Android**: Use Play Console to halt rollout or promote previous version
- **Web**: Redeploy previous build artifact

### Code Rollback
```bash
# Revert to previous commit
git revert HEAD
git push

# Trigger new build
eas build --profile production --platform all
```

## Security Checklist

- [ ] All secrets stored in EAS secrets, not code
- [ ] API keys restricted to specific domains/bundle IDs
- [ ] Razorpay webhook signatures verified
- [ ] Firebase Auth domain restrictions configured
- [ ] Sentry DSN not exposed in client (use EAS secret)
- [ ] Database credentials not in client
- [ ] HTTPS enforced for all API calls
- [ ] Certificate pinning configured (optional)
- [ ] App Transport Security (iOS) configured
- [ ] Network Security Config (Android) configured

## Performance Optimization

### Bundle Size
```bash
# Analyze bundle
npx expo export --platform web
npx webpack-bundle-analyzer dist/webpack-stats.json
```

### Image Optimization
- Use WebP format for images
- Implement responsive images with `srcSet`
- Use `expo-image` for optimized loading

### Code Splitting
- Use React.lazy for route-level splitting
- Dynamic imports for heavy features

## Support & Maintenance

### Regular Updates
- Update Expo SDK quarterly
- Update dependencies monthly
- Monitor security advisories

### Monitoring
- Set up Sentry alerts for error spikes
- Configure uptime monitoring for API
- Track Core Web Vitals for web

### Backup Strategy
- Database: Automated daily backups (managed PG)
- Assets: S3 versioning enabled
- Code: Git history + GitHub/GitLab backup