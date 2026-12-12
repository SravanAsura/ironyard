// ============================================
// IRONYARD - Theme System
// ============================================

import React, { createContext, useContext, useMemo, useEffect, useState, useCallback } from 'react';
import { useColorScheme as useRNColorScheme, Platform } from 'react-native';
import { theme, Theme } from '@/styles/theme';

// ============================================
// Theme Context
// ============================================

type ThemeMode = 'light' | 'dark';

interface ThemeContextValue {
  mode: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemColorScheme = useRNColorScheme();
  const [mode, setMode] = useState<ThemeMode>(() => {
    // Initialize from localStorage on web, or system on native
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme-mode') as ThemeMode | null;
      if (stored) return stored;
    }
    return systemColorScheme === 'dark' ? 'dark' : 'light';
  });

  // Sync with system changes (optional)
  useEffect(() => {
    if (Platform.OS !== 'web') {
      const newMode = systemColorScheme === 'dark' ? 'dark' : 'light';
      setMode(newMode);
    }
  }, [systemColorScheme]);

  // Persist to localStorage on web
  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      localStorage.setItem('theme-mode', mode);
      document.documentElement.setAttribute('data-theme', mode);
    }
  }, [mode]);

  const toggleTheme = useCallback(() => {
    setMode(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  const setTheme = useCallback((newMode: ThemeMode) => {
    setMode(newMode);
  }, []);

  const value = useMemo(() => ({ mode, toggleTheme, setTheme }), [mode, toggleTheme, setTheme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
};

// ============================================
// Main Theme Hook
// ============================================

export const useTheme = (): Theme => {
  const { mode } = useThemeContext();

  return useMemo(() => theme, [mode]);
};

// ============================================
// Additional Hooks
// ============================================

export const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export const useLocalStorage = <T,>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
      } catch {
        return initialValue;
      }
    }
    return initialValue;
  });

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue] as const;
};

export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const media = window.matchMedia(query);
      if (media.matches !== matches) {
        setMatches(media.matches);
      }
      const listener = () => setMatches(media.matches);
      media.addEventListener?.('change', listener);
      return () => media.removeEventListener?.('change', listener);
    }
  }, [query, matches]);

  return matches;
};

export const useOrientation = () => {
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');

  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const updateOrientation = () => {
        setOrientation(window.innerHeight > window.innerWidth ? 'portrait' : 'landscape');
      };
      updateOrientation();
      window.addEventListener('resize', updateOrientation);
      return () => window.removeEventListener('resize', updateOrientation);
    }
  }, []);

  return orientation;
};

export const useSafeArea = () => {
  // Returns safe area insets - would use react-native-safe-area-context in real app
  return {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  };
};

export const useBreakpoint = () => {
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isLargeDesktop = useMediaQuery('(min-width: 1280px)');

  return { isMobile, isTablet, isDesktop, isLargeDesktop };
};

export const useReducedMotion = (): boolean => {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReduced(mediaQuery.matches);
      const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    }
  }, []);

  return reduced;
};

export const useHighContrast = (): boolean => {
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-contrast: high)');
      setHighContrast(mediaQuery.matches);
      const handler = (e: MediaQueryListEvent) => setHighContrast(e.matches);
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    }
  }, []);

  return highContrast;
};

export const usePixelRatio = (): number => {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    return window.devicePixelRatio || 1;
  }
  return 1;
};

export const usePlatform = () => {
  const isWeb = Platform.OS === 'web';
  const isIOS = Platform.OS === 'ios';
  const isAndroid = Platform.OS === 'android';
  const isNative = isIOS || isAndroid;
  const isMobile = isNative;
  const isDesktop = isWeb && !isMobile;

  return { isWeb, isIOS, isAndroid, isNative, isMobile, isDesktop, os: Platform.OS };
};