// ============================================
// IRONYARD - Filter Bar Component
// ============================================

import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Badge, Text as AppText } from './ui';
import { useTheme } from '@/hooks/useTheme';
import { VehicleType, VehicleStatus } from '@/types';
import { spacing, colors, radius, typography } from '@/styles/theme';

interface FilterBarProps {
  selectedTypes: VehicleType[];
  selectedStatuses: VehicleStatus[];
  onTypeChange: (types: VehicleType[]) => void;
  onStatusChange: (statuses: VehicleStatus[]) => void;
  onClearAll: () => void;
  minRate?: number;
  maxRate?: number;
  onRateChange?: (min: number, max: number) => void;
  hasActiveFilters: boolean;
}

const VEHICLE_TYPES: { value: VehicleType; label: string }[] = [
  { value: 'jcb', label: 'JCB' },
  { value: 'excavator', label: 'EXCAVATOR' },
  { value: 'tractor', label: 'TRACTOR' },
  { value: 'lorry', label: 'LORRY' },
  { value: 'tipper', label: 'TIPPER' },
  { value: 'crane', label: 'CRANE' },
];

const VEHICLE_STATUSES: { value: VehicleStatus; label: string }[] = [
  { value: 'available', label: 'AVAILABLE' },
  { value: 'busy', label: 'ON SITE' },
  { value: 'maintenance', label: 'MAINTENANCE' },
  { value: 'offline', label: 'OFFLINE' },
];

export const FilterBar = ({
  selectedTypes,
  selectedStatuses,
  onTypeChange,
  onStatusChange,
  onClearAll,
  minRate,
  maxRate,
  onRateChange,
  hasActiveFilters,
}: FilterBarProps) => {
  const { colors, spacing, radius, typography } = useTheme();

  const toggleType = (type: VehicleType) => {
    const newTypes = selectedTypes.includes(type)
      ? selectedTypes.filter((t) => t !== type)
      : [...selectedTypes, type];
    onTypeChange(newTypes);
  };

  const toggleStatus = (status: VehicleStatus) => {
    const newStatuses = selectedStatuses.includes(status)
      ? selectedStatuses.filter((s) => s !== status)
      : [...selectedStatuses, status];
    onStatusChange(newStatuses);
  };

  const renderFilterChip = ({
    label,
    selected,
    onPress,
    variant = 'outline',
  }: {
    label: string;
    selected: boolean;
    onPress: () => void;
    variant?: 'outline' | 'default';
  }) => (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? colors.primary : variant === 'outline' ? 'transparent' : colors.muted,
          borderColor: selected ? colors.primary : colors.border,
          borderWidth: 1,
        },
      ]}
      android_ripple={{ color: colors.mutedForeground }}
    >
      <AppText
        variant="caption"
        weight="medium"
        color={selected ? 'primaryForeground' : selected ? 'primaryForeground' : 'foreground'}
        style={{ fontFamily: typography.fontFamily.mono }}
      >
        {label}
      </AppText>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Filter Toggle / Clear */}
      <View style={styles.headerRow}>
        <AppText variant="h4" weight="semibold" color="foreground" style={styles.filterTitle}>
          FILTERS
        </AppText>
        {hasActiveFilters && (
          <Pressable onPress={onClearAll} style={styles.clearButton} android_ripple={{ color: colors.mutedForeground }}>
            <AppText variant="caption" weight="medium" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
              CLEAR ALL
            </AppText>
          </Pressable>
        )}
      </View>

      {/* Vehicle Types */}
      <View style={styles.section}>
        <AppText variant="caption" color="muted" style={styles.sectionLabel}>
          EQUIPMENT TYPE
        </AppText>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.chipRow}>
          {VEHICLE_TYPES.map(({ value, label }) => (
            <View key={value} style={styles.chipWrapper}>
              {renderFilterChip({
                label,
                selected: selectedTypes.includes(value),
                onPress: () => toggleType(value),
              })}
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Status */}
      <View style={styles.section}>
        <AppText variant="caption" color="muted" style={styles.sectionLabel}>
          STATUS
        </AppText>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.chipRow}>
          {VEHICLE_STATUSES.map(({ value, label }) => (
            <View key={value} style={styles.chipWrapper}>
              {renderFilterChip({
                label,
                selected: selectedStatuses.includes(value),
                onPress: () => toggleStatus(value),
              })}
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Rate Range */}
      {(minRate !== undefined || maxRate !== undefined) && onRateChange && (
        <View style={styles.section}>
          <AppText variant="caption" color="muted" style={styles.sectionLabel}>
            RATE RANGE (₹/hr)
          </AppText>
          <View style={styles.rateInputs}>
            <View style={styles.rateInput}>
              <AppText variant="caption" color="muted">MIN</AppText>
              <input
                type="number"
                style={styles.rateInputField}
                value={minRate || ''}
                onChange={(e) => onRateChange(parseInt(e.target.value) || 0, maxRate || 5000)}
                placeholder="0"
              />
            </View>
            <AppText variant="caption" color="muted" style={styles.rateSeparator}>
              TO
            </AppText>
            <View style={styles.rateInput}>
              <AppText variant="caption" color="muted">MAX</AppText>
              <input
                type="number"
                style={styles.rateInputField}
                value={maxRate || ''}
                onChange={(e) => onRateChange(minRate || 0, parseInt(e.target.value) || 5000)}
                placeholder="5000"
              />
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

// Need to fix the input for React Native - use TextInput instead
import { TextInput } from 'react-native';

// Updated FilterBar with proper TextInput
export const FilterBarNative = ({
  selectedTypes,
  selectedStatuses,
  onTypeChange,
  onStatusChange,
  onClearAll,
  minRate,
  maxRate,
  onRateChange,
  hasActiveFilters,
}: FilterBarProps) => {
  const { colors, spacing, radius, typography } = useTheme();

  const toggleType = (type: VehicleType) => {
    const newTypes = selectedTypes.includes(type)
      ? selectedTypes.filter((t) => t !== type)
      : [...selectedTypes, type];
    onTypeChange(newTypes);
  };

  const toggleStatus = (status: VehicleStatus) => {
    const newStatuses = selectedStatuses.includes(status)
      ? selectedStatuses.filter((s) => s !== status)
      : [...selectedStatuses, status];
    onStatusChange(newStatuses);
  };

  const renderFilterChip = ({
    label,
    selected,
    onPress,
  }: {
    label: string;
    selected: boolean;
    onPress: () => void;
  }) => (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? colors.primary : 'transparent',
          borderColor: selected ? colors.primary : colors.border,
          borderWidth: 1,
        },
      ]}
      android_ripple={{ color: colors.mutedForeground }}
    >
      <AppText
        variant="caption"
        weight="medium"
        color={selected ? 'primaryForeground' : 'foreground'}
        style={{ fontFamily: typography.fontFamily.mono }}
      >
        {label}
      </AppText>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <AppText variant="h4" weight="semibold" color="foreground" style={styles.filterTitle}>
          FILTERS
        </AppText>
        {hasActiveFilters && (
          <Pressable onPress={onClearAll} style={styles.clearButton} android_ripple={{ color: colors.mutedForeground }}>
            <AppText variant="caption" weight="medium" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
              CLEAR ALL
            </AppText>
          </Pressable>
        )}
      </View>

      <View style={styles.section}>
        <AppText variant="caption" color="muted" style={styles.sectionLabel}>
          EQUIPMENT TYPE
        </AppText>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.chipRow}>
          {VEHICLE_TYPES.map(({ value, label }) => (
            <View key={value} style={styles.chipWrapper}>
              {renderFilterChip({
                label,
                selected: selectedTypes.includes(value),
                onPress: () => toggleType(value),
              })}
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <AppText variant="caption" color="muted" style={styles.sectionLabel}>
          STATUS
        </AppText>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.chipRow}>
          {VEHICLE_STATUSES.map(({ value, label }) => (
            <View key={value} style={styles.chipWrapper}>
              {renderFilterChip({
                label,
                selected: selectedStatuses.includes(value),
                onPress: () => toggleStatus(value),
              })}
            </View>
          ))}
        </ScrollView>
      </View>

      {(minRate !== undefined || maxRate !== undefined) && onRateChange && (
        <View style={styles.section}>
          <AppText variant="caption" color="muted" style={styles.sectionLabel}>
            RATE RANGE (₹/hr)
          </AppText>
          <View style={styles.rateInputs}>
            <View style={styles.rateInput}>
              <AppText variant="caption" color="muted">MIN</AppText>
              <TextInput
                style={styles.rateInputField}
                value={minRate?.toString() || ''}
                onChangeText={(text) => onRateChange(parseInt(text) || 0, maxRate || 5000)}
                placeholder="0"
                keyboardType="numeric"
                maxLength={4}
              />
            </View>
            <AppText variant="caption" color="muted" style={styles.rateSeparator}>
              TO
            </AppText>
            <View style={styles.rateInput}>
              <AppText variant="caption" color="muted">MAX</AppText>
              <TextInput
                style={styles.rateInputField}
                value={maxRate?.toString() || ''}
                onChangeText={(text) => onRateChange(minRate || 0, parseInt(text) || 5000)}
                placeholder="5000"
                keyboardType="numeric"
                maxLength={4}
              />
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing[4],
    gap: spacing[4],
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterTitle: {
    fontSize: 14,
  },
  clearButton: {
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
  },
  section: {
    gap: spacing[2],
  },
  sectionLabel: {
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  chipWrapper: {
    flexShrink: 0,
  },
  chip: {
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: radius.full,
    minWidth: 70,
    alignItems: 'center',
  },
  rateInputs: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing[3],
  },
  rateInput: {
    flex: 1,
    gap: spacing[1],
  },
  rateInputField: {
    height: 40,
    backgroundColor: colors.muted,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing[3],
    color: colors.foreground,
    fontFamily: typography.fontFamily.mono,
    fontSize: typography.fontSize.md,
  },
  rateSeparator: {
    marginBottom: 4,
  },
});