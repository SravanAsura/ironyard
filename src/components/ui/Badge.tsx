// ============================================
// IRONYARD - Badge Component
// Warm Fleet theme: terracotta accent, olive success, cream surfaces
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
  const { colors, spacing, typography, radius, shadows, elevation } = useTheme();

  const variantStyles = {
    default: { bg: colors.primary, color: colors.primaryForeground, borderColor: colors.primary },
    success: { bg: colors.success, color: colors.bg, borderColor: colors.success },
    warning: { bg: colors.warning, color: colors.bg, borderColor: colors.warning },
    danger: { bg: colors.danger, color: colors.bg, borderColor: colors.danger },
    info: { bg: colors.info, color: colors.bg, borderColor: colors.info },
    outline: { bg: 'transparent', color: colors.text, borderColor: colors.border },
    premium: { bg: colors.cautionBg, color: colors.caution, borderColor: colors.caution },
  };

  const sizeStyles = {
    xs: { px: 6, py: 2, fontSize: typography.fontSize.xs, gap: 4, dotSize: 4 },
    sm: { px: 8, py: 3, fontSize: typography.fontSize.xs, gap: 4, dotSize: 5 },
    md: { px: 10, py: 4, fontSize: typography.fontSize.sm, gap: 6, dotSize: 6 },
    lg: { px: 12, py: 5, fontSize: typography.fontSize.md, gap: 8, dotSize: 8 },
    xl: { px: 16, py: 6, fontSize: typography.fontSize.lg, gap: 8, dotSize: 10 },
    full: { px: 12, py: 5, fontSize: typography.fontSize.md, gap: 8, dotSize: 8, minWidth: '100%' },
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
            fontFamily: typography.fontFamily.sans,
            fontWeight: typography.fontWeight.medium,
            includeFontPadding: false,
            letterSpacing: 0.3,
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
      borderWidth: variant === 'outline' ? 1 : 0,
      borderRadius: 999,
      paddingHorizontal: s.px,
      paddingVertical: s.py,
      gap: s.gap,
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      justifyContent: 'center',
    },
    variant === 'outline' && { backgroundColor: 'transparent' },
    variant === 'premium' && { ...elevation.level2 },
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} style={containerStyle} activeOpacity={0.8}>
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