// ============================================
// IRONYARD - Aurora Command Slider Component
// Premium dark surfaces, amber brand, Manrope typography
// ============================================

import React from 'react';
import { View, StyleSheet, PanResponder, Animated, Text, Easing, Dimensions } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SliderProps {
  min?: number;
  max?: number;
  step?: number;
  value: number;
  onValueChange: (value: number) => void;
  onSlidingComplete?: (value: number) => void;
  disabled?: boolean;
  showValue?: boolean;
  valuePrefix?: string;
  valueSuffix?: string;
  trackHeight?: number;
  thumbSize?: number;
  style?: any;
  children?: React.ReactNode;
}

export const Slider = ({
  min = 0,
  max = 100,
  step = 1,
  value,
  onValueChange,
  onSlidingComplete,
  disabled = false,
  showValue = true,
  valuePrefix = '',
  valueSuffix = '',
  trackHeight = 6,
  thumbSize = 28,
  style,
  children,
}: SliderProps) => {
  const { colors, spacing, radius, shadows, elevation, animation, easing, interactions } = useTheme();

  const [animatedValue] = React.useState(new Animated.Value(value));
  const [isDragging, setIsDragging] = React.useState(false);

  const translateX = animatedValue.interpolate({
    inputRange: [min, max],
    outputRange: [0, SCREEN_WIDTH - 64],
    extrapolate: 'clamp',
  });

  const progressWidth = animatedValue.interpolate({
    inputRange: [min, max],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  React.useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value,
      duration: animation.normal,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [value, animatedValue, animation.normal]);

  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled,
      onMoveShouldSetPanResponder: () => !disabled,
      onPanResponderGrant: () => {
        setIsDragging(true);
        Animated.spring(animatedValue, {
          toValue: value,
          useNativeDriver: false,
          speed: 12,
          bounciness: 12,
        }).start();
      },
      onPanResponderMove: Animated.event(
        [
          null,
          {
            x: animatedValue.interpolate({
              inputRange: [0, SCREEN_WIDTH - 64],
              outputRange: [min, max],
              extrapolate: 'clamp',
            }) as any,
          },
        ],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: (_, gesture) => {
        setIsDragging(false);
        const newValue = Math.round(
          (gesture.moveX / (SCREEN_WIDTH - 64)) * (max - min) + min
        );
        const steppedValue = Math.round(newValue / step) * step;
        const clampedValue = Math.min(Math.max(steppedValue, min), max);
        onValueChange(clampedValue);
        onSlidingComplete?.(clampedValue);
        Animated.spring(animatedValue, {
          toValue: clampedValue,
          useNativeDriver: false,
          speed: 12,
          bounciness: 12,
        }).start();
      },
      onPanResponderTerminate: () => {
        setIsDragging(false);
      },
    })
  ).current;

  const getValueFromX = (x: number) => {
    const ratio = Math.min(Math.max(x / (SCREEN_WIDTH - 64), 0), 1);
    return Math.round((ratio * (max - min) + min) / step) * step;
  };

  const displayValue = animatedValue.interpolate({
    inputRange: [min, max],
    outputRange: [min.toString(), max.toString()],
    extrapolate: 'clamp',
  }) as unknown as string;

  return (
    <View style={[styles.container, style]} {...panResponder.panHandlers}>
      {children}
      <View style={styles.trackWrapper}>
        <View style={[styles.track, { height: trackHeight, borderRadius: trackHeight / 2 }]}>
          <Animated.View
            style={[
              styles.trackProgress,
              { height: trackHeight, borderRadius: trackHeight / 2, width: progressWidth },
            ]}
          />
        </View>
        <Animated.View
          style={[
            styles.thumb,
            {
              width: thumbSize,
              height: thumbSize,
              borderRadius: thumbSize / 2,
              backgroundColor: colors.caution,
              transform: [{ translateX }, { scale: isDragging ? 1.2 : 1 }],
              ...(isDragging ? elevation.level3 : elevation.level2),
            },
          ]}
        />
      </View>
      {showValue && (
        <View style={styles.valueContainer}>
          <Animated.Text
            style={[
              styles.valueText,
              {
                color: colors.textPrimary,
                fontFamily: 'Manrope_700Bold',
                fontSize: 24,
                fontWeight: '700',
              },
            ]}
          >
            {valuePrefix}{displayValue}{valueSuffix}
          </Animated.Text>
        </View>
      )}
    </View>
  );
};

interface RangeSliderProps {
  min?: number;
  max?: number;
  step?: number;
  values: [number, number];
  onValuesChange: (values: [number, number]) => void;
  onSlidingComplete?: (values: [number, number]) => void;
  disabled?: boolean;
  showValues?: boolean;
  valuePrefix?: string;
  valueSuffix?: string;
  trackHeight?: number;
  thumbSize?: number;
  style?: any;
}

export const RangeSlider = ({
  min = 0,
  max = 100,
  step = 1,
  values = [0, 100],
  onValuesChange,
  onSlidingComplete,
  disabled = false,
  showValues = true,
  valuePrefix = '',
  valueSuffix = '',
  trackHeight = 6,
  thumbSize = 28,
  style,
}: RangeSliderProps) => {
  const { colors, elevation, animation, easing } = useTheme();
  const [animatedValues] = React.useState([
    new Animated.Value(values[0]),
    new Animated.Value(values[1]),
  ]);
  const [activeThumb, setActiveThumb] = React.useState<0 | 1 | null>(null);

  const progressStart = animatedValues[0].interpolate({
    inputRange: [min, max],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });
  const progressEnd = animatedValues[1].interpolate({
    inputRange: [min, max],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  const thumb1X = animatedValues[0].interpolate({
    inputRange: [min, max],
    outputRange: [0, SCREEN_WIDTH - 64],
    extrapolate: 'clamp',
  });
  const thumb2X = animatedValues[1].interpolate({
    inputRange: [min, max],
    outputRange: [0, SCREEN_WIDTH - 64],
    extrapolate: 'clamp',
  });

  React.useEffect(() => {
    Animated.timing(animatedValues[0], {
      toValue: values[0],
      duration: animation.normal,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
    Animated.timing(animatedValues[1], {
      toValue: values[1],
      duration: animation.normal,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [values, animatedValues, animation.normal]);

  const createPanResponder = (index: 0 | 1) =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled,
      onMoveShouldSetPanResponder: () => !disabled,
      onPanResponderGrant: () => {
        setActiveThumb(index);
        Animated.spring(animatedValues[index], {
          toValue: values[index],
          useNativeDriver: false,
          speed: 12,
          bounciness: 12,
        }).start();
      },
      onPanResponderMove: Animated.event(
        [
          null,
          {
            x: animatedValues[index].interpolate({
              inputRange: [0, SCREEN_WIDTH - 64],
              outputRange: [min, max],
              extrapolate: 'clamp',
            }) as any,
          },
        ],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: (_, gesture) => {
        setActiveThumb(null);
        const newValue = Math.round(
          (gesture.moveX / (SCREEN_WIDTH - 64)) * (max - min) + min
        );
        const steppedValue = Math.round(newValue / step) * step;
        const clampedValue = Math.min(Math.max(steppedValue, min), max);
        const newValues = [...values] as [number, number];
        newValues[index] = clampedValue;
        // Ensure min <= max
        if (index === 0 && newValues[0] > newValues[1]) newValues[0] = newValues[1];
        if (index === 1 && newValues[1] < newValues[0]) newValues[1] = newValues[0];
        onValuesChange(newValues);
        onSlidingComplete?.(newValues);
        Animated.spring(animatedValues[index], {
          toValue: newValues[index],
          useNativeDriver: false,
          speed: 12,
          bounciness: 12,
        }).start();
      },
      onPanResponderTerminate: () => {
        setActiveThumb(null);
      },
    });

  const pan1 = React.useRef(createPanResponder(0)).current;
  const pan2 = React.useRef(createPanResponder(1)).current;

  const displayValue1 = animatedValues[0].interpolate({
    inputRange: [min, max],
    outputRange: [min.toString(), max.toString()],
    extrapolate: 'clamp',
  }) as unknown as string;
  const displayValue2 = animatedValues[1].interpolate({
    inputRange: [min, max],
    outputRange: [min.toString(), max.toString()],
    extrapolate: 'clamp',
  }) as unknown as string;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.trackWrapper}>
        <View style={[styles.track, { height: trackHeight, borderRadius: trackHeight / 2 }]}>
          <Animated.View
            style={[
              rangeStyles.rangeTrack,
              { height: trackHeight, borderRadius: trackHeight / 2, left: progressStart, right: progressEnd },
            ]}
          />
        </View>
        <Animated.View
          {...pan1.panHandlers}
          style={[
            styles.thumb,
            {
              width: thumbSize,
              height: thumbSize,
              borderRadius: thumbSize / 2,
              backgroundColor: colors.caution,
              transform: [{ translateX: thumb1X }, { scale: activeThumb === 0 ? 1.2 : 1 }],
              ...(activeThumb === 0 ? elevation.level3 : elevation.level2),
            },
          ]}
        />
        <Animated.View
          {...pan2.panHandlers}
          style={[
            styles.thumb,
            {
              width: thumbSize,
              height: thumbSize,
              borderRadius: thumbSize / 2,
              backgroundColor: colors.caution,
              transform: [{ translateX: thumb2X }, { scale: activeThumb === 1 ? 1.2 : 1 }],
              ...(activeThumb === 1 ? elevation.level3 : elevation.level2),
            },
          ]}
        />
      </View>
      {showValues && (
        <View style={rangeStyles.valuesContainer}>
          <Animated.Text
            style={[
              styles.valueText,
              {
                color: colors.textPrimary,
                fontFamily: 'Manrope_700Bold',
                fontSize: 20,
                fontWeight: '700',
              },
            ]}
          >
            {valuePrefix}
            {displayValue1}
            {valueSuffix}
          </Animated.Text>
          <Text style={[rangeStyles.separator, { color: colors.textMuted }]}>–</Text>
          <Animated.Text
            style={[
              styles.valueText,
              {
                color: colors.textPrimary,
                fontFamily: 'Manrope_700Bold',
                fontSize: 20,
                fontWeight: '700',
              },
            ]}
          >
            {valuePrefix}
            {displayValue2}
            {valueSuffix}
          </Animated.Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  trackWrapper: {
    position: 'relative',
    width: '100%',
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  track: {
    width: '100%',
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#2a2a2a',
    overflow: 'hidden',
  },
  trackProgress: {
    backgroundColor: '#F59E0B',
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
  thumb: {
    position: 'absolute',
    top: '50%',
    marginTop: -14,
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
    zIndex: 10,
  },
  valueContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  valueText: {
    includeFontPadding: false,
  },
});

const rangeStyles = StyleSheet.create({
  rangeTrack: {
    backgroundColor: '#F59E0B',
    position: 'absolute',
    top: 0,
    bottom: 0,
  },
  valuesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    gap: 8,
  },
  separator: {
    fontSize: 20,
    fontWeight: '600',
  },
});