// ============================================
// IRONYARD - Premium Avatar Component
// Industrial/Construction Theme with Elevated Design System
// ============================================

import React from 'react';
import { View, Text, StyleSheet, Image, ImageSourcePropType } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface AvatarProps {
  source?: ImageSourcePropType;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  shape?: 'circle' | 'square';
  status?: 'online' | 'offline' | 'busy' | 'away';
  statusPosition?: 'bottom-right' | 'top-right' | 'bottom-left' | 'top-left';
  style?: React.ComponentPropsWithoutRef<typeof View>['style'];
}

export const Avatar = ({
  source,
  name,
  size = 'md',
  shape = 'circle',
  status,
  statusPosition = 'bottom-right',
  style,
}: AvatarProps) => {
  const { colors, spacing, radius, typography, shadows, elevation } = useTheme();

  const sizeMap = {
    xs: 24,
    sm: 32,
    md: 40,
    lg: 56,
    xl: 72,
  };

  const sizeValue = typeof size === 'number' ? size : sizeMap[size];
  const fontSize = sizeValue * 0.35;
  const statusSize = sizeValue * 0.25;

  const borderRadius = shape === 'circle' ? radius.full : radius.md;

  const getInitials = (fullName: string) => {
    return fullName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getColorFromName = (fullName: string) => {
    const colors_list = [
      colors.primary,
      colors.success,
      colors.warning,
      colors.danger,
      colors.info,
      colors.caution,
    ];
    let hash = 0;
    for (let i = 0; i < fullName.length; i++) {
      hash = fullName.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors_list[Math.abs(hash) % colors_list.length];
  };

  const bgColor = name ? getColorFromName(name) : colors.muted;

  const statusColors = {
    online: colors.success,
    offline: colors.mutedForeground,
    busy: colors.danger,
    away: colors.warning,
  };

  const positionStyles = {
    'bottom-right': { bottom: -2, right: -2 },
    'top-right': { top: -2, right: -2 },
    'bottom-left': { bottom: -2, left: -2 },
    'top-left': { top: -2, left: -2 },
  };

  return (
    <View style={[styles.container, { width: sizeValue, height: sizeValue }, style]}>
      <View
        style={[
          styles.avatar,
          {
            width: sizeValue,
            height: sizeValue,
            borderRadius,
            backgroundColor: bgColor,
            overflow: 'hidden',
            ...elevation.level1,
          },
        ]}
      >
        {source ? (
          <Image source={source} style={styles.image} resizeMode="cover" />
        ) : name ? (
          <Text
            style={[
              styles.initials,
              {
                color: colors.foreground,
                fontSize: fontSize,
                fontFamily: typography.fontFamily.mono,
                fontWeight: typography.fontWeight.bold,
                letterSpacing: 0.5,
              },
            ]}
          >
            {getInitials(name)}
          </Text>
        ) : (
          <Text
            style={[
              styles.fallback,
              {
                color: colors.mutedForeground,
                fontSize: fontSize * 1.2,
                fontFamily: typography.fontFamily.mono,
              },
            ]}
          >
            👤
          </Text>
        )}
      </View>
      {status && (
        <View
          style={[
            styles.statusDot,
            {
              position: 'absolute',
              width: statusSize,
              height: statusSize,
              borderRadius: statusSize / 2,
              backgroundColor: statusColors[status],
              borderWidth: 2,
              borderColor: colors.background,
              ...positionStyles[statusPosition],
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  initials: {
    includeFontPadding: false,
  },
  fallback: {
    includeFontPadding: false,
  },
  statusDot: {},
});