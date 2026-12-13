// ============================================
// IRONYARD - Premium Card Component
// Industrial/Construction Theme with Elevated Design System
// ============================================

import React from 'react';
import { View, StyleSheet, Pressable, Text, Platform } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface CardProps extends React.ComponentPropsWithoutRef<typeof View> {
  variant?: 'default' | 'outlined' | 'elevated' | 'filled' | 'premium';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  onPress?: () => void;
  children: React.ReactNode;
}

export const Card = React.forwardRef<View, CardProps>(
  ({ variant = 'default', padding = 'md', onPress, children, style, ...props }, ref) => {
    const { colors, spacing, radius, elevation } = useTheme();

    const variantStyles = {
      default: {
        backgroundColor: colors.bgCard,
        borderWidth: 1,
        borderColor: colors.border,
        ...elevation.level1,
      },
      outlined: {
        backgroundColor: colors.bgCard,
        borderWidth: 1,
        borderColor: colors.border,
        ...elevation.level1,
      },
      elevated: {
        backgroundColor: colors.bgCard,
        borderWidth: 0,
        ...elevation.level3,
      },
      filled: {
        backgroundColor: colors.bg,
        borderWidth: 0,
        ...elevation.level1,
      },
      premium: {
        backgroundColor: colors.bgCard,
        borderWidth: 1,
        borderColor: colors.primary,
        borderLeftWidth: 4,
        ...elevation.premiumGlow,
      },
    };

    const paddingStyles = {
      none: spacing[0],
      sm: spacing[2],
      md: spacing[3],
      lg: spacing[4],
      xl: spacing[6],
    };

    const Component = onPress ? Pressable : View;

    return (
      <Component
        ref={ref}
        onPress={onPress}
        style={[
          styles.base,
          variantStyles[variant],
          { borderRadius: radius.xl, padding: paddingStyles[padding] },
          style,
        ]}
        android_ripple={onPress ? { color: colors.primary, borderless: false } : undefined}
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
  badge?: React.ReactNode;
}

export const CardHeader = ({ title, subtitle, action, badge, style, children, ...props }: CardHeaderProps) => {
  const { colors, spacing, typography, radius } = useTheme();

  return (
    <View style={[styles.header, { gap: spacing[1], marginBottom: spacing[3] }, style]} {...props}>
      <View style={styles.headerRow}>
        <View style={styles.headerContent}>
          <Text
            style={[
              styles.title,
              { color: colors.foreground, fontFamily: typography.fontFamily.mono, fontWeight: typography.fontWeight.bold, letterSpacing: 0.5 },
            ]}
          >
            {title}
          </Text>
          {subtitle && (
            <Text
              style={[
                styles.subtitle,
                { color: colors.mutedForeground, fontFamily: typography.fontFamily.mono, fontSize: 12 },
              ]}
            >
              {subtitle}
            </Text>
          )}
        </View>
        <View style={styles.headerActions}>
          {badge && badge}
          {action && <View style={styles.headerAction}>{action}</View>}
        </View>
      </View>
      {children}
    </View>
  );
};

interface CardContentProps extends React.ComponentPropsWithoutRef<typeof View> {}

export const CardContent = ({ style, children, ...props }: CardContentProps) => {
  return <View style={[styles.content, style]} {...props}>{children}</View>;
};

interface CardFooterProps extends React.ComponentPropsWithoutRef<typeof View> {
  align?: 'start' | 'center' | 'end';
}

export const CardFooter = ({ align = 'end', style, children, ...props }: CardFooterProps) => {
  const { spacing } = useTheme();
  const justifyMap = { start: 'flex-start' as const, center: 'center' as const, end: 'flex-end' as const };
  return (
    <View style={[styles.footer, { marginTop: spacing[3], paddingTop: spacing[3], justifyContent: justifyMap[align] }, style]} {...props}>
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  headerAction: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    includeFontPadding: false,
    letterSpacing: 0.5,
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
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#2a2a2a',
  },
});