// ============================================
// IRONYARD - Card Component
// ============================================

import React from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface CardProps extends React.ComponentPropsWithoutRef<typeof View> {
  variant?: 'default' | 'outlined' | 'elevated' | 'filled';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onPress?: () => void;
  children: React.ReactNode;
}

export const Card = React.forwardRef<View, CardProps>(
  ({ variant = 'default', padding = 'md', onPress, children, style, ...props }, ref) => {
    const { colors, spacing, radius, shadows } = useTheme();

    const variantStyles = {
      default: {
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.none,
      },
      outlined: {
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        ...shadows.none,
      },
      elevated: {
        backgroundColor: colors.card,
        borderWidth: 0,
        ...shadows.lg,
      },
      filled: {
        backgroundColor: colors.muted,
        borderWidth: 0,
        ...shadows.none,
      },
    };

    const paddingStyles = {
      none: spacing[0],
      sm: spacing[2],
      md: spacing[3],
      lg: spacing[4],
    };

    const Component = onPress ? Pressable : View;

    return (
      <Component
        ref={ref}
        onPress={onPress}
        style={[
          styles.base,
          variantStyles[variant],
          { borderRadius: radius.lg, padding: paddingStyles[padding] },
          style,
        ]}
        android_ripple={onPress ? { color: colors.mutedForeground, borderless: false } : undefined}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Card.displayName = 'Card';

// ============================================
// Card Sub-components
// ============================================

interface CardHeaderProps extends React.ComponentPropsWithoutRef<typeof View> {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const CardHeader = ({ title, subtitle, action, style, children, ...props }: CardHeaderProps) => {
  const { colors, spacing, typography } = useTheme();

  return (
    <View style={[styles.header, { gap: spacing[1], marginBottom: spacing[3] }, style]} {...props}>
      <View style={styles.headerRow}>
        <View style={styles.headerContent}>
          <Text
            style={[
              styles.title,
              { color: colors.foreground, fontFamily: typography.fontFamily.mono, fontWeight: typography.fontWeight.semibold },
            ]}
          >
            {title}
          </Text>
          {subtitle && (
            <Text
              style={[
                styles.subtitle,
                { color: colors.mutedForeground, fontFamily: typography.fontFamily.mono },
              ]}
            >
              {subtitle}
            </Text>
          )}
        </View>
        {action && <View style={styles.headerAction}>{action}</View>}
      </View>
      {children}
    </View>
  );
};

interface CardContentProps extends React.ComponentPropsWithoutRef<typeof View> {}

export const CardContent = ({ style, children, ...props }: CardContentProps) => {
  return <View style={[styles.content, style]} {...props}>{children}</View>;
};

interface CardFooterProps extends React.ComponentPropsWithoutRef<typeof View> {}

export const CardFooter = ({ style, children, ...props }: CardFooterProps) => {
  const { spacing } = useTheme();
  return (
    <View style={[styles.footer, { marginTop: spacing[3], paddingTop: spacing[3] }, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    width: '100%',
  },
  header: {
    width: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    width: '100%',
  },
  headerContent: {
    flex: 1,
  },
  headerAction: {
    marginLeft: 8,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    includeFontPadding: false,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 18,
    includeFontPadding: false,
    marginTop: 2,
  },
  content: {
    width: '100%',
  },
  footer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
    borderTopWidth: 1,
  },
});