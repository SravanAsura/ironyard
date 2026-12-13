// ============================================
// IRONYARD - Premium Badge Component
// Industrial/Construction Theme with Elevated Design System
// ============================================

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, GestureResponderEvent } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'outline' | 'premium';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  dot?: boolean;
  children: React.ReactNode;
  style?: React.ComponentPropsWithoutRef<typeof View>['style'];
  onPress?: (event: GestureResponderEvent) => void;
}

export const Badge = ({
  variant = 'default',
  size = 'md',
  dot = false,
  children,
  style,
  onPress,
}: BadgeProps) => {
  const { colors, spacing, typography, radius, shadows, gradients, elevation } = useTheme();

  const variantStyles = {
    default: { bg: colors.caution, color: colors.textInverse, borderColor: colors.caution },
    success: { bg: colors.success, color: colors.textPrimary, borderColor: colors.success },
    warning: { bg: colors.warning, color: colors.textInverse, borderColor: colors.warning },
    danger: { bg: colors.danger, color: colors.textPrimary, borderColor: colors.danger },
    info: { bg: colors.info, color: colors.textPrimary, borderColor: colors.info },
    outline: { bg: colors.bgCard, color: colors.foreground, borderColor: colors.border },
    premium: { bg: colors.primary, color: colors.textPrimary, borderColor: colors.primary },
  };

  const sizeStyles = {
    xs: { px: 6, py: 2, fontSize: 10, gap: 4, dotSize: 4 },
    sm: { px: 8, py: 3, fontSize: 11, gap: 4, dotSize: 5 },
    md: { px: 10, py: 4, fontSize: 12, gap: 6, dotSize: 6 },
    lg: { px: 12, py: 5, fontSize: 14, gap: 8, dotSize: 8 },
    xl: { px: 16, py: 6, fontSize: 16, gap: 8, dotSize: 10 },
    full: { px: 12, py: 5, fontSize: 14, gap: 8, dotSize: 8, minWidth: '100%' },
  };

  const v = variantStyles[variant];
  const s = sizeStyles[size];

  const inner = (
    <>
      {dot && (
        <View
          style={{
            width: s.dotSize,
            height: s.dotSize,
            borderRadius: s.dotSize / 2,
            backgroundColor: v.color,
          }}
        />
      )}
      <Text
        style={[
          styles.text,
          {
            color: v.color,
            fontSize: s.fontSize,
            fontFamily: typography.fontFamily.mono,
            fontWeight: '600',
            includeFontPadding: false,
            letterSpacing: 0.5,
          },
        ]}
      >
        {children}
      </Text>
    </>
  );

  const containerStyle = [
    styles.base,
    {
      backgroundColor: v.bg,
      borderColor: v.borderColor,
      borderWidth: 1,
      borderRadius: 999,
      paddingHorizontal: s.px,
      paddingVertical: s.py,
      gap: s.gap,
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      justifyContent: 'center',
    },
    variant === 'outline' && { backgroundColor: colors.bgCard },
    variant === 'premium' && { ...elevation.premiumGlow },
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} style={containerStyle}>
        {inner}
      </TouchableOpacity>
    );
  }

  return <View style={containerStyle}>{inner}</View>;
};

const styles = StyleSheet.create({
  base: {},
  text: {
    includeFontPadding: false,
  },
});