// ============================================
// IRONYARD - Premium Button Component
// Industrial/Construction Theme with Micro-interactions
// ============================================

import React from 'react';
import { Pressable, Text, StyleSheet, View, PressableProps, StyleProp, ViewStyle, Animated, Platform } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { tints } from '@/styles/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ButtonProps extends Omit<PressableProps, 'style'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'success' | 'warning' | 'danger' | 'destructive';
  size?: 'xs' | 'sm' | 'md' | 'lg';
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
    const { colors, spacing, radius, typography, shadows, gradients, interactions, easing, animVariants, elevation, opacity } = useTheme();
    const scaleAnim = React.useRef(new Animated.Value(1)).current;
    const opacityAnim = React.useRef(new Animated.Value(1)).current;
    const isDisabled = disabled || loading;

    const handlePressIn = () => {
      if (isDisabled) return;
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: interactions.active.scale,
          useNativeDriver: true,
          speed: 16,
          bounciness: 8,
        }),
        Animated.timing(opacityAnim, {
          toValue: interactions.active.opacity,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    };

    const handlePressOut = () => {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          speed: 16,
          bounciness: 8,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    };

    const variantStyles = {
      primary: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
        textColor: colors.textInverse,
        gradientColors: gradients.primary.colors,
        shadow: elevation.premiumGlow,
      },
      secondary: {
        backgroundColor: colors.info,
        borderColor: colors.info,
        textColor: colors.textInverse,
        gradientColors: gradients.secondary.colors,
        shadow: shadows.md,
      },
      outline: {
        backgroundColor: 'transparent',
        borderColor: colors.border,
        textColor: colors.textPrimary,
        gradientColors: null,
        shadow: shadows.none,
      },
      ghost: {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        textColor: colors.textPrimary,
        gradientColors: null,
        shadow: shadows.none,
      },
      success: {
        backgroundColor: colors.success,
        borderColor: colors.success,
        textColor: colors.textInverse,
        gradientColors: gradients.success.colors,
        shadow: shadows.caution,
      },
      warning: {
        backgroundColor: colors.warning,
        borderColor: colors.warning,
        textColor: colors.textInverse,
        gradientColors: gradients.primary.colors,
        shadow: shadows.glow.md,
      },
      danger: {
        backgroundColor: colors.danger,
        borderColor: colors.danger,
        textColor: colors.textInverse,
        gradientColors: [colors.danger, tints.danger[700]],
        shadow: { shadowColor: colors.danger, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 6 },
      },
      destructive: {
        backgroundColor: colors.danger,
        borderColor: colors.danger,
        textColor: colors.textInverse,
        gradientColors: [colors.danger, tints.danger[700]],
        shadow: { shadowColor: colors.danger, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 6 },
      },
    };

    const sizeStyles = {
      xs: {
        paddingVertical: spacing[1],
        paddingHorizontal: spacing[2],
        fontSize: typography.fontSize.xs,
        iconSize: 14,
        gap: spacing[1],
        minHeight: 32,
      },
      sm: {
        paddingVertical: spacing[2],
        paddingHorizontal: spacing[3],
        fontSize: typography.fontSize.sm,
        iconSize: 16,
        gap: spacing[2],
        minHeight: 40,
      },
      md: {
        paddingVertical: spacing[3],
        paddingHorizontal: spacing[4],
        fontSize: typography.fontSize.md,
        iconSize: 18,
        gap: spacing[2],
        minHeight: 44,
      },
      lg: {
        paddingVertical: spacing[4],
        paddingHorizontal: spacing[6],
        fontSize: typography.fontSize.lg,
        iconSize: 20,
        gap: spacing[3],
        minHeight: 52,
      },
      xl: {
        paddingVertical: spacing[5],
        paddingHorizontal: spacing[8],
        fontSize: typography.fontSize.xl,
        iconSize: 24,
        gap: spacing[4],
        minHeight: 60,
      },
    };

    const v = variantStyles[variant];
    const s = sizeStyles[size];

    return (
      <AnimatedPressable
        ref={ref}
        onPress={isDisabled ? undefined : onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={({ pressed }) => [
          styles.base,
          {
            backgroundColor: isDisabled ? colors.muted : v.backgroundColor,
            borderColor: isDisabled ? colors.muted : v.borderColor,
            borderWidth: (variant === 'outline' || variant === 'ghost') ? 1 : 0,
            borderRadius: radius.md,
            paddingVertical: s.paddingVertical,
            paddingHorizontal: s.paddingHorizontal,
            width: fullWidth ? '100%' : undefined,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: s.gap,
            opacity: isDisabled ? opacity.disabled : pressed ? 0.9 : 1,
            transform: [{ scale: scaleAnim }],
          },
          style,
        ]}
        android_ripple={variant === 'primary' ? { color: 'rgba(255, 255, 255, 0.1)' } : { color: colors.mutedForeground, borderless: false }}
        {...props}
      >
        {loading ? (
          <LoadingSpinner size={s.iconSize} color={v.textColor} />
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
      </AnimatedPressable>
    );
  }
);

Button.displayName = 'Button';

const LoadingSpinner: React.FC<{ size: number; color: string }> = ({ size, color }) => {
  const spinAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const spin = Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      })
    );
    spin.start();
    return () => spin.stop();
  }, [spinAnim]);

  const rotate = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View style={{ transform: [{ rotate }] }}>
      <Text style={{ fontSize: size, color, transform: [{ rotate: '90deg' }] }}>
        ⟳
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    textAlign: 'center',
    includeFontPadding: false,
  },
});