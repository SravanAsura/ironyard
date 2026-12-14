// ============================================
// IRONYARD - Aurora Command Card Component
// Premium dark surfaces, amber brand, Manrope typography
// ============================================

import React from 'react';
import { View, StyleSheet, ViewStyle, Pressable, Text, Platform, StyleProp } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface CardProps {
  variant?: 'default' | 'elevated' | 'outlined' | 'glass';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  onPress?: () => void;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

export const Card = React.forwardRef<View, CardProps>(
  (
    {
      variant = 'default',
      padding = 'md',
      onPress,
      children,
      style,
      testID,
    },
    ref
  ) => {
    const { colors, spacing, radius, shadows, elevation, glass, opacity } = useTheme();

    const variantStyles = {
      default: {
        backgroundColor: colors.bgCard,
        borderColor: colors.border,
        borderWidth: 1,
        ...shadows.none,
      },
      elevated: {
        backgroundColor: colors.bgCard,
        borderColor: 'transparent',
        borderWidth: 0,
        ...elevation.level2,
      },
      outlined: {
        backgroundColor: 'transparent',
        borderColor: colors.border,
        borderWidth: 1,
        ...shadows.none,
      },
      glass: {
        backgroundColor: glass.frosted.backgroundColor,
        borderColor: glass.frosted.border.replace('1px solid ', '').replace('rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.08)'),
        borderWidth: 1,
        ...elevation.level2,
      },
    };

    const paddingStyles = {
      none: 0,
      sm: spacing[3],
      md: spacing[4],
      lg: spacing[6],
      xl: spacing[8],
    };

    const v = variantStyles[variant];
    const p = paddingStyles[padding];

    const Component = onPress ? Pressable : View;

    return (
      <Component
        ref={ref}
        onPress={onPress}
        style={[
          styles.base,
          {
            backgroundColor: v.backgroundColor,
            borderColor: v.borderColor,
            borderWidth: v.borderWidth,
            borderRadius: radius.lg,
            padding: p,
            ...v.shadowColor ? {
              shadowColor: v.shadowColor,
              shadowOffset: v.shadowOffset,
              shadowOpacity: v.shadowOpacity,
              shadowRadius: v.shadowRadius,
              elevation: v.elevation,
            } : {},
          },
          style,
        ]}
        testID={testID}
        android_ripple={onPress ? { color: colors.caution + '20', borderless: false } : undefined}
      >
        {children}
      </Component>
    );
  }
);

Card.displayName = 'Card';

export const CardHeader = ({
  title,
  subtitle,
  children,
  style
}: {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  style?: ViewStyle
}) => (
  <View style={[styles.header, style]}>
    {title && <CardTitle>{title}</CardTitle>}
    {subtitle && <CardSubtitle>{subtitle}</CardSubtitle>}
    {children}
  </View>
);

export const CardTitle = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => {
  const { colors, typography } = useTheme();
  return (
    <Text style={[
      styles.title,
      { color: colors.textPrimary, fontFamily: typography.fontFamily.sans, fontWeight: typography.fontWeight.medium },
      style,
    ]}>
      {children}
    </Text>
  );
};

export const CardSubtitle = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => {
  const { colors, typography } = useTheme();
  return (
    <Text style={[
      styles.subtitle,
      { color: colors.textSecondary, fontFamily: typography.fontFamily.sans, fontWeight: typography.fontWeight.normal },
      style,
    ]}>
      {children}
    </Text>
  );
};

export const CardContent = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => (
  <View style={[styles.content, style]}>{children}</View>
);

export const CardFooter = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => (
  <View style={[styles.footer, style]}>{children}</View>
);

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
  header: {
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
  content: {},
  footer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
  },
});