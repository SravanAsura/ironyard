// ============================================
// IRONYARD - Expo Config with Environment Support
// ============================================

import 'dotenv/config';

export default ({ config }) => {
  const isProduction = process.env.APP_ENV === 'production';
  const isPreview = process.env.APP_ENV === 'preview';

  const appName = isProduction ? 'IronYard' : isPreview ? 'IronYard Preview' : 'IronYard Dev';
  const bundleId = isProduction
    ? 'com.ironyard.app'
    : isPreview
      ? 'com.ironyard.app.preview'
      : 'com.ironyard.app.dev';

  return {
    ...config,
    name: appName,
    slug: 'ironyard-app',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'automatic',
    splash: {
      image: './assets/splash.png',
      resizeMode: 'contain',
      backgroundColor: '#0a0a0a'
    },
    updates: {
      fallbackToCacheTimeout: 0,
      url: 'https://u.expo.dev/your-project-id'
    },
    runtimeVersion: {
      policy: 'appVersion'
    },
    assetBundlePatterns: [
      '**/*'
    ],
    ios: {
      supportsTablet: true,
      bundleIdentifier: bundleId,
      buildNumber: '100',
      infoPlist: {
        NSCameraUsageDescription: 'IronYard needs camera access for site check-in photos and document scanning',
        NSLocationWhenInUseUsageDescription: 'IronYard needs location access for site navigation and geofence verification',
        NSLocationAlwaysAndWhenInUseUsageDescription: 'IronYard needs background location for active job tracking',
        NSPhotoLibraryUsageDescription: 'IronYard needs photo library access for uploading site documents and equipment photos',
        NSBluetoothPeripheralUsageDescription: 'IronYard uses Bluetooth for equipment proximity detection',
        UIBackgroundModes: ['location', 'fetch', 'remote-notification'],
        ITSAppUsesNonExemptEncryption: false
      },
      associatedDomains: ['applinks:ironyard.app'],
      config: {
        googleMapsApiKey: process.env.IOS_GOOGLE_MAPS_API_KEY
      }
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#0a0a0a'
      },
      package: bundleId,
      versionCode: 100,
      permissions: [
        'CAMERA',
        'ACCESS_FINE_LOCATION',
        'ACCESS_COARSE_LOCATION',
        'ACCESS_BACKGROUND_LOCATION',
        'READ_EXTERNAL_STORAGE',
        'WRITE_EXTERNAL_STORAGE',
        'BLUETOOTH',
        'BLUETOOTH_ADMIN',
        'BLUETOOTH_CONNECT',
        'BLUETOOTH_SCAN',
        'VIBRATE',
        'RECEIVE_BOOT_COMPLETED',
        'FOREGROUND_SERVICE',
        'FOREGROUND_SERVICE_LOCATION',
        'POST_NOTIFICATIONS'
      ],
      config: {
        googleMaps: {
          apiKey: process.env.ANDROID_GOOGLE_MAPS_API_KEY
        }
      },
      intentFilters: [
        {
          action: 'VIEW',
          autoVerify: true,
          data: [
            {
              scheme: 'https',
              host: 'ironyard.app'
            }
          ],
          category: ['BROWSABLE', 'DEFAULT']
        }
      ]
    },
    plugins: [
      'expo-router',
      'expo-font',
      [
        'expo-location',
        {
          locationAlwaysAndWhenInUsePermission: 'IronYard needs location access for site navigation and geofence verification'
        }
      ],
      [
        'expo-camera',
        {
          cameraPermission: 'IronYard needs camera access for site check-in photos and document scanning'
        }
      ],
      [
        'expo-image-picker',
        {
          photosPermission: 'IronYard needs photo library access for uploading site documents and equipment photos'
        }
      ],
      [
        'expo-notifications',
        {
          icon: './assets/notification-icon.png',
          color: '#FFC107',
          sounds: ['./assets/notification-sound.wav'],
          mode: 'production'
        }
      ],
      [
        'expo-splash-screen',
        {
          image: './assets/splash.png',
          imageWidth: 200,
          resizeMode: 'contain',
          backgroundColor: '#0a0a0a',
          dark: {
            image: './assets/splash-dark.png',
            backgroundColor: '#0a0a0a'
          }
        }
      ],
      'expo-secure-store',
      [
        'expo-build-properties',
        {
          ios: {
            useFrameworks: 'static'
          },
          android: {
            enableProguardInReleaseBuilds: true,
            minifyEnabled: true
          }
        }
      ]
    ],
    web: {
      favicon: './assets/favicon.png',
      bundler: 'metro',
      output: 'static',
      name: 'IronYard Web',
      themeColor: '#C65D3A',
      background: '#FDF8F3',
      build: {
        babel: {
          include: ['@expo/vector-icons', 'expo-router']
        }
      }
    },
    experiments: {
      typedRoutes: true,
      tsconfigPaths: true
    },
    extra: {
      router: {
        origin: false
      },
      basePath: '/ironyard/',
      apiUrl: process.env.EXPO_PUBLIC_API_URL || 'https://api.ironyard.app',
      wsUrl: process.env.EXPO_PUBLIC_WS_URL || 'wss://api.ironyard.app',
      mapsApiKey: process.env.EXPO_PUBLIC_MAPS_API_KEY,
      razorpayKeyId: process.env.EXPO_PUBLIC_RAZORPAY_KEY_ID,
      sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
      environment: process.env.APP_ENV || 'development',
      eas: {
        projectId: 'your-project-id'
      }
    },
    owner: 'your-expo-username'
  };
};