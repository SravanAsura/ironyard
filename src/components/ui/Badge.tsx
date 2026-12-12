// ============================================
// IRONYARD - Badge Component
// ============================================

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, GestureResponderEvent } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'destructive' | 'info' | 'outline';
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
  const { colors, spacing, typography } = useTheme();

  const variantStyles = {
    default: { bg: colors.caution, color: colors.textInverse, borderColor: colors.caution },
    success: { bg: colors.success, color: colors.textPrimary, borderColor: colors.success },
    warning: { bg: colors.warning, color: colors.textInverse, borderColor: colors.warning },
    destructive: { bg: colors.danger, color: colors.textPrimary, borderColor: colors.danger },
    info: { bg: colors.info, color: colors.textPrimary, borderColor: colors.info },
    outline: { bg: 'transparent', color: colors.textPrimary, borderColor: colors.border },
  };

  const sizeStyles = {
    xs: { px: spacing.xs, py: spacing[0], fontSize: typography.fontSize.xs, gap: spacing[0], dotSize: 4 },
    sm: { px: spacing.sm, py: spacing.xs, fontSize: typography.caption.fontSize, gap: spacing.xs, dotSize: 6 },
    md: { px: spacing.sm, py: spacing.xs, fontSize: typography.bodySmall.fontSize, gap: spacing.xs, dotSize: 8 },
    lg: { px: spacing.md, py: spacing.sm, fontSize: typography.body.fontSize, gap: spacing.sm, dotSize: 10 },
    xl: { px: spacing.lg, py: spacing.md, fontSize: typography.fontSize.xl, gap: spacing.sm, dotSize: 12 },
    full: { px: spacing.md, py: spacing.sm, fontSize: typography.body.fontSize, gap: spacing.sm, dotSize: 8 },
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
            fontFamily: typography.caption.fontFamily,
            fontWeight: '600',
            includeFontPadding: false,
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
    },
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
  text: {},
});
