// ============================================
// IRONYARD - Button Component
// ============================================

import React from 'react';
import { Pressable, Text, StyleSheet, View, PressableProps, StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ButtonProps extends Omit<PressableProps, 'style'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'success' | 'warning';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const Button = React.forwardRef<View, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      style,
      disabled,
      onPress,
      ...props
    },
    ref
  ) => {
    const { colors, spacing, radius, typography } = useTheme();

    const variantStyles = {
      primary: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
        textColor: colors.primaryForeground,
      },
      secondary: {
        backgroundColor: colors.info,
        borderColor: colors.info,
        textColor: colors.infoForeground,
      },
      outline: {
        backgroundColor: 'transparent',
        borderColor: colors.border,
        textColor: colors.foreground,
      },
      ghost: {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        textColor: colors.foreground,
      },
      destructive: {
        backgroundColor: colors.destructive,
        borderColor: colors.destructive,
        textColor: colors.destructiveForeground,
      },
      success: {
        backgroundColor: colors.success,
        borderColor: colors.success,
        textColor: colors.successForeground,
      },
      warning: {
        backgroundColor: colors.warning,
        borderColor: colors.warning,
        textColor: colors.successForeground,
      },
    };

    const sizeStyles = {
      xs: {
        paddingVertical: spacing[1],
        paddingHorizontal: spacing[2],
        fontSize: typography.fontSize.xs,
        iconSize: 14,
        gap: spacing[1],
      },
      sm: {
        paddingVertical: spacing[2],
        paddingHorizontal: spacing[3],
        fontSize: typography.fontSize.sm,
        iconSize: 16,
        gap: spacing[2],
      },
      md: {
        paddingVertical: spacing[3],
        paddingHorizontal: spacing[4],
        fontSize: typography.fontSize.md,
        iconSize: 18,
        gap: spacing[2],
      },
      lg: {
        paddingVertical: spacing[4],
        paddingHorizontal: spacing[6],
        fontSize: typography.fontSize.lg,
        iconSize: 20,
        gap: spacing[3],
      },
      xl: {
        paddingVertical: spacing[5],
        paddingHorizontal: spacing[8],
        fontSize: typography.fontSize.xl,
        iconSize: 22,
        gap: spacing[3],
      },
    };

    const v = variantStyles[variant];
    const s = sizeStyles[size];

    const isDisabled = disabled || loading;

    return (
      <Pressable
        ref={ref}
        onPress={isDisabled ? undefined : onPress}
        style={({ pressed }) => [
          styles.base,
          {
            backgroundColor: isDisabled ? colors.muted : v.backgroundColor,
            borderColor: isDisabled ? colors.muted : v.borderColor,
            borderWidth: variant === 'outline' ? 1 : 0,
            borderRadius: radius.md,
            paddingVertical: s.paddingVertical,
            paddingHorizontal: s.paddingHorizontal,
            width: fullWidth ? '100%' : undefined,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: s.gap,
            opacity: isDisabled ? 0.6 : pressed ? 0.8 : 1,
          },
          style,
        ]}
        android_ripple={{ color: colors.mutedForeground, borderless: false }}
        {...props}
      >
        {loading ? (
          <View style={styles.spinner} />
        ) : (
          <>
            {leftIcon && <View style={{ width: s.iconSize, height: s.iconSize }}>{leftIcon}</View>}
            <Text
              style={[
                styles.text,
                {
                  color: v.textColor,
                  fontSize: s.fontSize,
                  fontFamily: typography.fontFamily.mono,
                  fontWeight: typography.fontWeight.medium,
                },
              ]}
            >
              {children}
            </Text>
            {rightIcon && <View style={{ width: s.iconSize, height: s.iconSize }}>{rightIcon}</View>}
          </>
        )}
      </Pressable>
    );
  }
);

Button.displayName = 'Button';

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
  },
  text: {
    textAlign: 'center',
    includeFontPadding: false,
  },
  spinner: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: 'transparent',
    borderTopColor: 'currentColor',
    borderRadius: 10,
  },
});