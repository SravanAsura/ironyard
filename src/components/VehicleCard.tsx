// ============================================
// IRONYARD - Vehicle Card Component
// ============================================

import React from 'react';
import { View, StyleSheet, Pressable, Image, StyleProp, ViewStyle } from 'react-native';
import { Card, Badge, Text as AppText } from './ui';
import { colors } from '@/styles/theme';
import { useTheme } from '@/hooks/useTheme';
import { Vehicle, VehicleType, VehicleStatus } from '@/types';

interface VehicleCardProps {
  vehicle: Vehicle;
  onPress?: () => void;
  showOwner?: boolean;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
}

const VEHICLE_TYPE_LABELS: Record<VehicleType, string> = {
  jcb: 'JCB',
  excavator: 'EXCAVATOR',
  tractor: 'TRACTOR',
  lorry: 'LORRY',
  tipper: 'TIPPER',
  crane: 'CRANE',
  piling_rig: 'PILING RIG',
  concrete_pump: 'CONCRETE PUMP',
};

const VEHICLE_TYPE_ICONS: Record<VehicleType, string> = {
  jcb: '🚜',
  excavator: '⛏️',
  tractor: '🚜',
  lorry: '🚛',
  tipper: '🚛',
  crane: '🏗️',
  piling_rig: '🏗️',
  concrete_pump: '🏗️',
};

const STATUS_CONFIG: Record<VehicleStatus, { variant: BadgeProps['variant']; label: string }> = {
  available: { variant: 'success', label: 'AVAILABLE' },
  busy: { variant: 'warning', label: 'ON SITE' },
  maintenance: { variant: 'danger', label: 'MAINTENANCE' },
  offline: { variant: 'outline', label: 'OFFLINE' },
};

type BadgeProps = {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'outline' | 'premium';
};

export const VehicleCard = ({
  vehicle,
  onPress,
  showOwner = false,
  compact = false,
  style,
}: VehicleCardProps) => {
  const { colors, spacing, typography } = useTheme();
  const statusConfig = STATUS_CONFIG[vehicle.status];
  const typeLabel = VEHICLE_TYPE_LABELS[vehicle.type];
  const typeIcon = VEHICLE_TYPE_ICONS[vehicle.type];

  const formatRate = (rate: number) => {
    return `₹${rate.toLocaleString('en-IN')}/hr`;
  };

  const formatSpec = (spec: string) => {
    return spec;
  };

  if (compact) {
    return (
      <Pressable onPress={onPress} style={[styles.compactContainer, style]} android_ripple={{ color: colors.mutedForeground }}>
        <View style={styles.compactRow}>
          <AppText style={styles.compactIcon}>{typeIcon}</AppText>
          <View style={styles.compactInfo}>
            <AppText variant="mono" weight="semibold" color="foreground">
              {vehicle.id}
            </AppText>
            <AppText variant="caption" color="muted">
              {vehicle.model} • {formatRate(vehicle.ratePerHour)}
            </AppText>
          </View>
          <Badge variant={statusConfig.variant} size="sm">
            {statusConfig.label}
          </Badge>
        </View>
      </Pressable>
    );
  }

  return (
    <Card variant="outlined" onPress={onPress} padding="md" style={style}>
      <View style={styles.header}>
        <View style={styles.typeWrapper}>
          <AppText style={styles.typeIcon}>{typeIcon}</AppText>
          <View style={styles.typeInfo}>
            <AppText variant="mono" weight="semibold" color="foreground" style={styles.vehicleId}>
              {vehicle.id}
            </AppText>
            <AppText variant="caption" color="muted" style={styles.typeLabel}>
              {typeLabel}
            </AppText>
          </View>
        </View>
        <Badge variant={statusConfig.variant} size="sm" dot>
          {statusConfig.label}
        </Badge>
      </View>

      <View style={styles.divider} />

      <View style={styles.modelRow}>
        <AppText variant="h4" weight="medium" color="foreground" numberOfLines={1}>
          {vehicle.model}
        </AppText>
        <AppText variant="mono" weight="semibold" color="primary" style={styles.rate}>
          {formatRate(vehicle.ratePerHour)}
        </AppText>
      </View>

      <AppText variant="caption" color="muted" style={styles.spec}>
        {vehicle.spec}
      </AppText>

      {vehicle.currentSiteId && (
        <View style={styles.siteRow}>
          <AppText variant="caption" color="muted">
            CURRENT SITE:
          </AppText>
          <AppText variant="caption" weight="medium" color="foreground">
            {vehicle.currentSiteId}
          </AppText>
        </View>
      )}

      <View style={styles.footer}>
        <View style={styles.footerItem}>
          <AppText variant="caption" color="muted">ENGINE</AppText>
          <AppText variant="mono" weight="medium" color="foreground">
            {vehicle.specs.engineHP} HP
          </AppText>
        </View>
        <View style={styles.footerItem}>
          <AppText variant="caption" color="muted">FUEL</AppText>
          <AppText variant="mono" weight="medium" color="foreground" style={{ textTransform: 'uppercase' }}>
            {vehicle.specs.fuelType}
          </AppText>
        </View>
        {vehicle.specs.bucketCapacity && (
          <View style={styles.footerItem}>
            <AppText variant="caption" color="muted">BUCKET</AppText>
            <AppText variant="mono" weight="medium" color="foreground">
              {vehicle.specs.bucketCapacity}m³
            </AppText>
          </View>
        )}
        {vehicle.specs.liftCapacity && (
          <View style={styles.footerItem}>
            <AppText variant="caption" color="muted">LIFT</AppText>
            <AppText variant="mono" weight="medium" color="foreground">
              {vehicle.specs.liftCapacity}t
            </AppText>
          </View>
        )}
      </View>

      {showOwner && (
        <View style={styles.ownerRow}>
          <AppText variant="caption" color="muted">OWNER</AppText>
          <AppText variant="mono" weight="medium" color="foreground">
            {vehicle.ownerId}
          </AppText>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  compactContainer: {
    paddingVertical: 8,
  },
  compactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  compactIcon: {
    fontSize: 24,
    includeFontPadding: false,
  },
  compactInfo: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  typeWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  typeIcon: {
    fontSize: 28,
    includeFontPadding: false,
  },
  typeInfo: {
    gap: 2,
  },
  vehicleId: {
    fontSize: 14,
    includeFontPadding: false,
  },
  typeLabel: {
    fontSize: 10,
    includeFontPadding: false,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 12,
  },
  modelRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  rate: {
    fontSize: 16,
    includeFontPadding: false,
  },
  spec: {
    marginBottom: 12,
  },
  siteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
    padding: 8,
    backgroundColor: colors.cautionBg,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  footerItem: {
    flexDirection: 'column',
    gap: 2,
  },
  ownerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
});