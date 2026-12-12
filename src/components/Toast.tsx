// ============================================
// IRONYARD - Toast System
// ============================================

import React, { createContext, useContext, useState, useCallback } from 'react';
import { View, StyleSheet, Animated, Text, Pressable } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Text as AppText } from './ui';
import { spacing, radius } from '@/styles/theme';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

interface ToastContextType {
  toasts: Toast[];
  showToast: (message: string, type: Toast['type'], duration?: number) => void;
  hideToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: Toast['type'], duration = 4000) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newToast: Toast = { id, message, type, duration };
    setToasts((prev) => [...prev, newToast]);

    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
  }, []);

  const hideToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, showToast, hideToast }}>
      {children}
      <ToastContainer toasts={toasts} onHide={hideToast} />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

const ToastContainer = ({ toasts, onHide }: { toasts: Toast[]; onHide: (id: string) => void }) => {
  const { colors } = useTheme();

  const typeStyles = {
    success: { bg: 'rgba(16, 185, 129, 0.9)', border: '#10b981', icon: '✓' },
    error: { bg: 'rgba(239, 68, 68, 0.9)', border: '#ef4444', icon: '✕' },
    warning: { bg: 'rgba(245, 158, 11, 0.9)', border: '#f59e0b', icon: '⚠' },
    info: { bg: 'rgba(59, 130, 246, 0.9)', border: '#3b82f6', icon: 'ℹ' },
  };

  return (
    <View style={styles.container} pointerEvents="box-none">
      {toasts.map((toast) => {
        const style = typeStyles[toast.type];
        return (
          <AnimatedToast
            key={toast.id}
            toast={toast}
            style={style}
            onHide={onHide}
          />
        );
      })}
    </View>
  );
};

const AnimatedToast = ({
  toast,
  style,
  onHide,
}: {
  toast: Toast;
  style: { bg: string; border: string; icon: string };
  onHide: (id: string) => void;
}) => {
  const [anim] = React.useState(new Animated.Value(0));
  const { colors, spacing, radius, typography } = useTheme();

  React.useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: false,
    }).start();

    if (toast.duration && toast.duration > 0) {
      const timer = setTimeout(() => {
        Animated.timing(anim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }).start(() => {
          onHide(toast.id);
        });
      }, toast.duration);
      return () => clearTimeout(timer);
    }
  }, []);

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 0],
  });
  const opacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <Animated.View
      style={[
        styles.toast,
        {
          backgroundColor: style.bg,
          borderColor: style.border,
          transform: [{ translateY }],
          opacity,
        },
      ]}
    >
      <View style={styles.toastContent}>
        <Text style={styles.toastIcon}>{style.icon}</Text>
        <AppText variant="body-sm" weight="medium" color="foreground" style={styles.toastText}>
          {toast.message}
        </AppText>
      </View>
      <Pressable onPress={() => onHide(toast.id)} style={styles.closeButton}>
        <Text style={styles.closeIcon}>✕</Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: 16,
    right: 16,
    zIndex: 9999,
    gap: 8,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing[3],
    borderRadius: radius.lg,
    borderWidth: 1,
    minHeight: 56,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  toastContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    flex: 1,
  },
  toastIcon: {
    fontSize: 18,
  },
  toastText: {
    flex: 1,
  },
  closeButton: {
    padding: spacing[1],
  },
  closeIcon: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.7)',
  },
});