// ============================================
// IRONYARD - Text Component
// ============================================

import React from 'react';
import { Text as RNText, StyleSheet, TextProps as RNTextProps } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface TextProps extends RNTextProps {
  variant?: 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'body-sm' | 'caption' | 'mono' | 'code' | 'xs';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  color?: 'foreground' | 'muted' | 'primary' | 'success' | 'warning' | 'destructive' | 'info' | 'primaryForeground' | 'mutedForeground';
  align?: 'left' | 'center' | 'right' | 'justify';
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  numberOfLines?: number;
  ellipsizeMode?: 'head' | 'middle' | 'tail' | 'clip';
}

export const Text = React.forwardRef<RNText, TextProps>(
  (
    {
      variant = 'body',
      weight = 'regular',
      color = 'foreground',
      align = 'left',
      textAlign,
      numberOfLines,
      ellipsizeMode = 'tail',
      children,
      style,
      ...props
    },
    ref
  ) => {
    const { colors, typography } = useTheme();

    const variantStyles = {
      display: { fontSize: typography.fontSize['4xl'], lineHeight: typography.lineHeight.tight, fontFamily: typography.fontFamily.display },
      h1: { fontSize: typography.fontSize['3xl'], lineHeight: typography.lineHeight.tight, fontFamily: typography.fontFamily.display },
      h2: { fontSize: typography.fontSize['2xl'], lineHeight: typography.lineHeight.snug, fontFamily: typography.fontFamily.display },
      h3: { fontSize: typography.fontSize.xl, lineHeight: typography.lineHeight.snug, fontFamily: typography.fontFamily.display },
      h4: { fontSize: typography.fontSize.lg, lineHeight: typography.lineHeight.snug, fontFamily: typography.fontFamily.mono },
      body: { fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.normal, fontFamily: typography.fontFamily.sans },
      'body-sm': { fontSize: typography.fontSize.sm, lineHeight: typography.lineHeight.normal, fontFamily: typography.fontFamily.sans },
      caption: { fontSize: typography.fontSize.xs, lineHeight: typography.lineHeight.normal, fontFamily: typography.fontFamily.mono },
      mono: { fontSize: typography.fontSize.md, lineHeight: typography.lineHeight.normal, fontFamily: typography.fontFamily.mono },
      code: { fontSize: typography.fontSize.sm, lineHeight: typography.lineHeight.normal, fontFamily: typography.fontFamily.mono },
      xs: { fontSize: typography.fontSize.xs, lineHeight: typography.lineHeight.normal, fontFamily: typography.fontFamily.mono },
    };

    const weightStyles = {
      regular: typography.fontWeight.normal,
      medium: typography.fontWeight.medium,
      semibold: typography.fontWeight.semibold,
      bold: typography.fontWeight.bold,
    };

    const colorStyles = {
      foreground: colors.foreground,
      muted: colors.mutedForeground,
      primary: colors.primary,
      success: colors.success,
      warning: colors.warning,
      destructive: colors.destructive,
      info: colors.info,
      primaryForeground: colors.primaryForeground,
      mutedForeground: colors.mutedForeground,
    };

    return (
      <RNText
        ref={ref}
        style={[
          styles.base,
          variantStyles[variant],
          { fontWeight: weightStyles[weight], color: colorStyles[color], textAlign: textAlign || align },
          style,
        ]}
        numberOfLines={numberOfLines}
        ellipsizeMode={ellipsizeMode}
        {...props}
      >
        {children}
      </RNText>
    );
  }
);

Text.displayName = 'Text';

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});