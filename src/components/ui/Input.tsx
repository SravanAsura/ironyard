// ============================================
// IRONYARD - Input Component
// ============================================

import React from 'react';
import { View, TextInput, StyleSheet, Text, Animated, Easing, NativeSyntheticEvent, TextInputFocusEventData } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface InputProps extends React.ComponentProps<typeof TextInput> {
  label?: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
}

export const Input = React.forwardRef<TextInput, InputProps>(
  (
    {
      label,
      placeholder,
      error,
      helperText,
      leftIcon,
      rightIcon,
      fullWidth = true,
      style,
      disabled,
      onFocus,
      onBlur,
      onChangeText,
      ...props
    },
    ref
  ) => {
    const { colors, spacing, radius, typography } = useTheme();
    const [focused, setFocused] = React.useState(false);
    const [anim] = React.useState(new Animated.Value(0));

    const hasError = !!error;
    const borderColor = hasError
      ? colors.destructive
      : focused
      ? colors.primary
      : colors.border;
    const labelColor = hasError
      ? colors.destructive
      : focused
      ? colors.primary
      : colors.mutedForeground;

    const handleFocus = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setFocused(true);
      Animated.timing(anim, {
        toValue: 1,
        duration: 150,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }).start();
      onFocus?.(e);
    };

    const handleBlur = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setFocused(false);
      Animated.timing(anim, {
        toValue: 0,
        duration: 150,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }).start();
      onBlur?.(e);
    };

    const handleChange = (text: string) => {
      onChangeText?.(text);
    };

    return (
      <View style={[styles.container, fullWidth && styles.fullWidth, style]}>
        {label && (
          <Animated.View
            style={[
              styles.label,
              {
                opacity: focused || props.value ? 1 : 0,
                transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [0, -20] }) }],
              },
            ]}
          >
            <Text
              style={[
                styles.labelText,
                { color: labelColor, fontFamily: typography.fontFamily.mono, fontSize: typography.fontSize.xs },
              ]}
            >
              {label}
            </Text>
          </Animated.View>
        )}
        <View style={[styles.inputWrapper, { borderColor, borderWidth: focused || hasError ? 2 : 1 }]}>
          {leftIcon && <View style={styles.iconWrapper}>{leftIcon}</View>}
          <TextInput
            ref={ref}
            placeholder={label && !focused && !props.value ? label : placeholder}
            placeholderTextColor={colors.mutedForeground}
            style={[
              styles.input,
              {
                color: colors.foreground,
                fontFamily: typography.fontFamily.mono,
                fontSize: typography.fontSize.md,
                paddingLeft: leftIcon ? 0 : undefined,
                paddingRight: rightIcon ? 0 : undefined,
              },
            ]}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChangeText={handleChange}
            autoCapitalize="none"
            autoCorrect={false}
            editable={!disabled}
            {...props}
          />
          {rightIcon && <View style={styles.iconWrapper}>{rightIcon}</View>}
        </View>
        {(error || helperText) && (
          <View style={styles.helperWrapper}>
            {error && (
              <Text
                style={[
                  styles.helperText,
                  { color: colors.destructive, fontFamily: typography.fontFamily.mono, fontSize: typography.fontSize.xs },
                ]}
              >
                {error}
              </Text>
            )}
            {helperText && !error && (
              <Text
                style={[
                  styles.helperText,
                  { color: colors.mutedForeground, fontFamily: typography.fontFamily.mono, fontSize: typography.fontSize.xs },
                ]}
              >
                {helperText}
              </Text>
            )}
          </View>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';

const styles = StyleSheet.create({
  container: {
    gap: 6,
    width: '100%',
  },
  fullWidth: {
    width: '100%',
  },
  label: {
    position: 'absolute',
    top: 0,
    left: 12,
    zIndex: 1,
    pointerEvents: 'none',
  },
  labelText: {
    backgroundColor: 'transparent',
    paddingHorizontal: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 8,
    minHeight: 48,
    paddingHorizontal: 12,
  },
  iconWrapper: {
    paddingHorizontal: 4,
  },
  input: {
    flex: 1,
    minHeight: 48,
    includeFontPadding: false,
  },
  helperWrapper: {
    marginTop: 4,
    paddingHorizontal: 4,
  },
  helperText: {
    includeFontPadding: false,
  },
});