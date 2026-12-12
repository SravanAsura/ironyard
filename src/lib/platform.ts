// ============================================
// IRONYARD - Platform Utilities
// ============================================

import { Platform, Dimensions, PixelRatio } from 'react-native';

export const isWeb = Platform.OS === 'web';
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const isMobile = isIOS || isAndroid;
export const isNative = isMobile;
export const isDesktop = isWeb && !isMobile;

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const scale = SCREEN_WIDTH / 375;

export const screenWidth = SCREEN_WIDTH;
export const screenHeight = SCREEN_HEIGHT;
export const pixelRatio = PixelRatio.get();

export const normalize = (size: number) => {
  const newSize = size * scale;
  if (isIOS) {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  }
  return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
};

export const spacing = {
  xs: normalize(4),
  sm: normalize(8),
  md: normalize(16),
  lg: normalize(24),
  xl: normalize(32),
  xxl: normalize(48),
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const fontSize = {
  xs: normalize(10),
  sm: normalize(12),
  md: normalize(14),
  lg: normalize(16),
  xl: normalize(20),
  xxl: normalize(24),
  xxxl: normalize(32),
  display: normalize(40),
};

export const fontFamily = {
  regular: 'System',
  medium: 'System',
  semibold: 'System',
  bold: 'System',
  mono: Platform.select({
    ios: 'Menlo',
    android: 'monospace',
    web: 'JetBrains Mono, Menlo, monospace',
    default: 'monospace',
  }),
};

export const shadows = {
  sm: {
    web: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
    },
    android: {
      elevation: 1,
    },
  },
  md: {
    web: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
    },
    android: {
      elevation: 4,
    },
  },
  lg: {
    web: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.1,
      shadowRadius: 15,
    },
    android: {
      elevation: 8,
    },
  },
  xl: {
    web: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 20 },
      shadowOpacity: 0.1,
      shadowRadius: 25,
    },
    android: {
      elevation: 12,
    },
  },
} as const;

export const animations = {
  fast: 150,
  normal: 250,
  slow: 350,
};

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1536,
};

export const isTablet = () => {
  if (isWeb) return false;
  const { width, height } = Dimensions.get('screen');
  const aspectRatio = height / width;
  return (width >= 768 || height >= 768) && aspectRatio < 1.6;
};

export const getWindowDimensions = () => Dimensions.get('window');
export const getScreenDimensions = () => Dimensions.get('screen');

export const hapticFeedback = (type: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error' = 'light') => {
  if (isNative) {
    // React Native Haptic Feedback would go here
    // import { HapticFeedback } from 'expo-haptics';
    // HapticFeedback.impactAsync(HapticFeedback.ImpactFeedbackStyle[type.toUpperCase()]);
  }
};

export const vibrate = (pattern?: number[]) => {
  if (isNative && Platform.OS === 'android') {
    // Vibration.vibrate(pattern || 100);
  }
};

export const safeAreaInsets = {
  top: isIOS ? 44 : 24,
  bottom: isIOS ? 34 : 0,
  left: 0,
  right: 0,
};

export const keyboardBehavior = isWeb ? 'padding' : 'height';

export const inputMode = {
  text: 'text',
  email: 'email',
  tel: 'tel',
  numeric: 'numeric',
  decimal: 'decimal',
  search: 'search',
  url: 'url',
};

export const cursor = {
  pointer: 'pointer',
  default: 'default',
  text: 'text',
  notAllowed: 'not-allowed',
  grab: 'grab',
  grabbing: 'grabbing',
};

export const userSelect = {
  none: 'none',
  text: 'text',
  all: 'all',
  auto: 'auto',
};