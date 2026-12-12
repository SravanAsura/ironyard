// ============================================
// IRONYARD - Platform-Specific Hooks
// ============================================

import { useEffect, useState, useCallback } from 'react';
import { Platform, Dimensions, ScaledSize, NativeModules } from 'react-native';
import { useColorScheme as useRNColorScheme } from 'react-native';

const { StatusBarManager } = NativeModules;

/**
 * Platform-safe color scheme hook
 * Falls back to 'light' on web SSR
 */
export function useColorScheme(): 'light' | 'dark' | null {
  const [hasHydrated, setHasHydrated] = useState(false);
  const colorScheme = useRNColorScheme();

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  if (!hasHydrated) return 'dark'; // Default to dark for SSR
  return colorScheme ?? null;
}

/**
 * Window dimensions hook with orientation support
 */
export function useWindowDimensions(): ScaledSize {
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove?.();
  }, []);

  return dimensions;
}

/**
 * Screen dimensions hook (includes status bar, etc.)
 */
export function useScreenDimensions(): ScaledSize {
  const [dimensions, setDimensions] = useState(Dimensions.get('screen'));

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ screen }) => {
      setDimensions(screen);
    });
    return () => subscription?.remove?.();
  }, []);

  return dimensions;
}

/**
 * Orientation hook
 */
export function useOrientation(): 'portrait' | 'landscape' {
  const { width, height } = useWindowDimensions();
  return height > width ? 'portrait' : 'landscape';
}

/**
 * Safe area insets hook
 */
export function useSafeAreaInsets() {
  const [insets, setInsets] = useState({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  });

  useEffect(() => {
    if (Platform.OS === 'ios' && StatusBarManager) {
      StatusBarManager.getHeight((data: { height: number }) => {
        setInsets(prev => ({ ...prev, top: data.height }));
      });
    }
  }, []);

  return insets;
}

/**
 * Keyboard visibility hook
 */
export function useKeyboard() {
  const [isVisible, setIsVisible] = useState(false);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    const { Keyboard } = require('react-native');

    const showListener = Keyboard.addListener('keyboardDidShow', (e: any) => {
      setIsVisible(true);
      setHeight(e.endCoordinates.height);
    });

    const hideListener = Keyboard.addListener('keyboardDidHide', () => {
      setIsVisible(false);
      setHeight(0);
    });

    return () => {
      showListener?.remove?.();
      hideListener?.remove?.();
    };
  }, []);

  return { isVisible, height };
}

/**
 * Network status hook (requires @react-native-community/netinfo)
 */
export function useNetworkStatus() {
  const [isConnected, setIsConnected] = useState(true);
  const [isInternetReachable, setIsInternetReachable] = useState(true);
  const [type, setType] = useState<'wifi' | 'cellular' | 'none' | 'unknown'>('unknown');

  useEffect(() => {
    if (Platform.OS === 'web') {
      const handleOnline = () => {
        setIsConnected(true);
        setIsInternetReachable(true);
      };
      const handleOffline = () => {
        setIsConnected(false);
        setIsInternetReachable(false);
      };

      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);

      return () => {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      };
    }

    // Native: use @react-native-community/netinfo
    // import NetInfo from '@react-native-community/netinfo';
    // const unsubscribe = NetInfo.addEventListener(state => {
    //   setIsConnected(state.isConnected ?? false);
    //   setIsInternetReachable(state.isInternetReachable ?? false);
    //   setType(state.type as any);
    // });
    // return unsubscribe;
  }, []);

  return { isConnected, isInternetReachable, type };
}

/**
 * App state hook (foreground/background)
 */
export function useAppState() {
  const [state, setState] = useState<'active' | 'background' | 'inactive'>('active');

  useEffect(() => {
    if (Platform.OS === 'web') {
      const handleVisibilityChange = () => {
        setState(document.visibilityState === 'visible' ? 'active' : 'background');
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);
      return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }

    // Native: use AppState from react-native
    // import { AppState } from 'react-native';
    // const subscription = AppState.addEventListener('change', setState);
    // return () => subscription.remove();
  }, []);

  return state;
}

/**
 * Platform-specific haptic feedback
 */
export function useHaptics() {
  const impact = useCallback((style: 'light' | 'medium' | 'heavy' = 'light') => {
    if (Platform.OS === 'web') return;
    // import { HapticFeedback } from 'expo-haptics';
    // HapticFeedback.impactAsync(HapticFeedback.ImpactFeedbackStyle[style.toUpperCase()]);
  }, []);

  const notification = useCallback((type: 'success' | 'warning' | 'error') => {
    if (Platform.OS === 'web') return;
    // import { HapticFeedback } from 'expo-haptics';
    // HapticFeedback.notificationAsync(HapticFeedback.NotificationFeedbackType[type.toUpperCase()]);
  }, []);

  const selection = useCallback(() => {
    if (Platform.OS === 'web') return;
    // import { HapticFeedback } from 'expo-haptics';
    // HapticFeedback.selectionAsync();
  }, []);

  return { impact, notification, selection };
}

/**
 * Vibration hook (Android only)
 */
export function useVibration() {
  const vibrate = useCallback((pattern?: number[]) => {
    if (Platform.OS !== 'android') return;
    // import { Vibration } from 'react-native';
    // Vibration.vibrate(pattern || 100);
  }, []);

  const cancel = useCallback(() => {
    if (Platform.OS !== 'android') return;
    // import { Vibration } from 'react-native';
    // Vibration.cancel();
  }, []);

  return { vibrate, cancel };
}

/**
 * Share hook (platform-specific)
 */
export function useShare() {
  const share = useCallback(async (content: { title?: string; message?: string; url?: string }) => {
    if (Platform.OS === 'web') {
      if (navigator.share) {
        try {
          await navigator.share(content);
          return true;
        } catch {
          return false;
        }
      }
      // Fallback: copy to clipboard
      if (content.url) {
        await navigator.clipboard.writeText(content.url);
        return true;
      }
      return false;
    }

    // Native: use Share from react-native
    // import { Share } from 'react-native';
    // try {
    //   await Share.share(content);
    //   return true;
    // } catch {
    //   return false;
    // }
    return false;
  }, []);

  return { share };
}

/**
 * Clipboard hook
 */
export function useClipboard() {
  const copy = useCallback(async (text: string) => {
    if (Platform.OS === 'web') {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // Native: use Clipboard from react-native
    // import { Clipboard } from 'react-native';
    // await Clipboard.setString(text);
    return true;
  }, []);

  const paste = useCallback(async () => {
    if (Platform.OS === 'web') {
      return await navigator.clipboard.readText();
    }
    // Native: use Clipboard from react-native
    // import { Clipboard } from 'react-native';
    // return await Clipboard.getString();
    return '';
  }, []);

  return { copy, paste };
}

/**
 * Linking hook (open URLs, phone, email, maps)
 */
export function useLinking() {
  const openURL = useCallback(async (url: string) => {
    if (Platform.OS === 'web') {
      window.open(url, '_blank');
      return true;
    }
    // Native: use Linking from react-native
    // import { Linking } from 'react-native';
    // const supported = await Linking.canOpenURL(url);
    // if (supported) await Linking.openURL(url);
    return true;
  }, []);

  const openPhone = useCallback((phone: string) => {
    return openURL(`tel:${phone.replace(/\s+/g, '')}`);
  }, [openURL]);

  const openEmail = useCallback((email: string, subject?: string, body?: string) => {
    const params = new URLSearchParams();
    if (subject) params.append('subject', subject);
    if (body) params.append('body', body);
    return openURL(`mailto:${email}?${params.toString()}`);
  }, [openURL]);

  const openMaps = useCallback((lat: number, lng: number, label?: string) => {
    const query = label ? `${lat},${lng}(${encodeURIComponent(label)})` : `${lat},${lng}`;
    if (Platform.OS === 'ios') {
      return openURL(`maps://?q=${query}`);
    }
    if (Platform.OS === 'android') {
      return openURL(`geo:${query}`);
    }
    return openURL(`https://maps.google.com/?q=${query}`);
  }, [openURL]);

  const openDirections = useCallback((destLat: number, destLng: number, srcLat?: number, srcLng?: number) => {
    if (Platform.OS === 'ios') {
      const src = srcLat && srcLng ? `&saddr=${srcLat},${srcLng}` : '';
      return openURL(`maps://?daddr=${destLat},${destLng}${src}&dirflg=d`);
    }
    if (Platform.OS === 'android') {
      const src = srcLat && srcLng ? `&saddr=${srcLat},${srcLng}` : '';
      return openURL(`google.navigation:q=${destLat},${destLng}${src}&mode=d`);
    }
    return openURL(`https://www.google.com/maps/dir/${srcLat || ''},${srcLng || ''}/${destLat},${destLng}`);
  }, [openURL]);

  return { openURL, openPhone, openEmail, openMaps, openDirections };
}

/**
 * Media query hook for responsive design (web)
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      // On native, we can infer from dimensions
      const { width } = Dimensions.get('window');
      if (query.includes('max-width: 640px')) setMatches(width <= 640);
      else if (query.includes('max-width: 768px')) setMatches(width <= 768);
      else if (query.includes('max-width: 1024px')) setMatches(width <= 1024);
      else if (query.includes('min-width: 1024px')) setMatches(width >= 1024);
      return;
    }

    const mediaQuery = window.matchMedia(query);
    setMatches(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

/**
 * Breakpoint hooks
 */
export const useBreakpoint = () => {
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isLargeDesktop = useMediaQuery('(min-width: 1280px)');

  return { isMobile, isTablet, isDesktop, isLargeDesktop };
};

/**
 * Reduced motion preference hook
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      // Native: use AccessibilityInfo from react-native
      // import { AccessibilityInfo } from 'react-native';
      // AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
      // const listener = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
      // return () => listener.remove();
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return reduced;
}

/**
 * High contrast preference hook
 */
export function useHighContrast(): boolean {
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'web') return;

    const mediaQuery = window.matchMedia('(prefers-contrast: high)');
    setHighContrast(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setHighContrast(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return highContrast;
}

/**
 * Device pixel ratio hook
 */
export function usePixelRatio(): number {
  if (Platform.OS === 'web') return window.devicePixelRatio || 1;
  // Native: use PixelRatio from react-native
  // import { PixelRatio } from 'react-native';
  // return PixelRatio.get();
  return 1;
}

/**
 * Platform detection hook
 */
export function usePlatform() {
  const isWeb = Platform.OS === 'web';
  const isIOS = Platform.OS === 'ios';
  const isAndroid = Platform.OS === 'android';
  const isNative = isIOS || isAndroid;
  const isMobile = isNative;
  const isDesktop = isWeb && !isMobile;

  return { isWeb, isIOS, isAndroid, isNative, isMobile, isDesktop, os: Platform.OS };
}