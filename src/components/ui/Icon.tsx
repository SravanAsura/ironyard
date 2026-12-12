// ============================================
// IRONYARD - Icon Component (Ionicons wrapper)
// ============================================

import React from 'react';
import { StyleSheet, TextProps, ViewStyle, TextStyle } from 'react-native';
import { Ionicons as IoniconsBase } from '@expo/vector-icons';

type IonIconName = string;

export interface IconProps extends Omit<TextProps, 'children'> {
  name: IonIconName;
  size?: number;
  color?: string;
  style?: ViewStyle | TextStyle;
}

export const Icon = React.forwardRef<React.ComponentRef<typeof IoniconsBase>, IconProps>(
  ({ name, size = 24, color = '#ffffff', style, ...props }, ref) => {
    return (
      <IoniconsBase
        ref={ref}
        name={name as any}
        size={size}
        color={color}
        style={[styles.icon, style]}
        {...props}
      />
    );
  }
);

Icon.displayName = 'Icon';

// Backwards-compatible alias so existing files can keep the <Ionicons ... /> JSX
export const Ionicons = Icon;

const styles = StyleSheet.create({
  icon: {
    fontSize: 24,
  },
});