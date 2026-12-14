// ============================================
// IRONYARD - Site Card Component
// ============================================

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Card, Badge, Text as AppText, Avatar } from './ui';
import { useTheme } from '@/hooks/useTheme';
import { Site } from '@/types';

import { StyleProp, ViewStyle } from 'react-native';

interface SiteCardProps {
  site: Site;
  onPress?: () => void;
  compact?: boolean;
  showDistance?: boolean;
  distance?: string;
  style?: StyleProp<ViewStyle>;
  className?: string;
}

export const SiteCard = ({
  site,
  onPress,
  compact = false,
  showDistance = false,
  distance,
  style,
  className,
}: SiteCardProps) => {
  const { colors, spacing, typography } = useTheme();

  const activeCount = site.activeVehicles?.length || 0;

  if (compact) {
    return (
      <Pressable onPress={onPress} style={[styles.compactContainer, style]} android_ripple={{ color: colors.mutedForeground }}>
        <View style={styles.compactRow}>
          <View style={styles.compactIcon}>
            <Text style={styles.compactIconText}>🏗️</Text>
          </View>
          <View style={styles.compactInfo}>
            <AppText variant="mono" weight="semibold" color="foreground">
              {site.name}
            </AppText>
            <AppText variant="caption" color="muted">
              {site.address}
            </AppText>
          </View>
          <View style={styles.compactMeta}>
            {showDistance && distance && (
              <AppText variant="caption" weight="medium" color="primary" style={styles.distanceText}>
                {distance}
              </AppText>
            )}
            {activeCount > 0 && (
              <Badge variant="warning" size="sm" dot>
                {activeCount} ACTIVE
              </Badge>
            )}
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Card variant="outlined" onPress={onPress} padding="md" style={style}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.iconWrapper}>
            <Text style={styles.iconText}>🏗️</Text>
          </View>
          <View style={styles.headerInfo}>
            <AppText variant="h4" weight="semibold" color="foreground" numberOfLines={1}>
              {site.name}
            </AppText>
            <AppText variant="caption" color="muted">
              {site.address}
            </AppText>
          </View>
        </View>
        <View style={styles.headerRight}>
          {showDistance && distance && (
            <AppText variant="mono" weight="medium" color="primary" style={styles.distanceText}>
              {distance}
            </AppText>
          )}
          <Badge variant={site.active ? 'success' : 'outline'} size="sm" dot>
            {site.active ? 'ACTIVE' : 'INACTIVE'}
          </Badge>
        </View>
      </View>

      <View style={styles.divider} />

      {site.description && (
        <AppText variant="body-sm" color="muted" style={styles.description} numberOfLines={2}>
          {site.description}
        </AppText>
      )}

      <View style={styles.metaGrid}>
        <View style={styles.metaItem}>
          <AppText variant="caption" color="muted">CUSTOMER</AppText>
          <AppText variant="mono" weight="medium" color="foreground">
            {site.customerId}
          </AppText>
        </View>
        <View style={styles.metaItem}>
          <AppText variant="caption" color="muted">GEOFENCE</AppText>
          <AppText variant="mono" weight="medium" color="foreground">
            {site.geofenceRadius}m
          </AppText>
        </View>
        <View style={styles.metaItem}>
          <AppText variant="caption" color="muted">VEHICLES</AppText>
          <AppText variant="mono" weight="medium" color="foreground">
            {activeCount} ON SITE
          </AppText>
        </View>
        <View style={styles.metaItem}>
          <AppText variant="caption" color="muted">COORDS</AppText>
          <AppText variant="mono" weight="medium" color="foreground" style={styles.coords}>
            {site.coordinates.latitude.toFixed(4)}, {site.coordinates.longitude.toFixed(4)}
          </AppText>
        </View>
      </View>

      {activeCount > 0 && (
        <View style={styles.activeVehicles}>
          <AppText variant="caption" color="muted" style={styles.activeLabel}>
            ACTIVE EQUIPMENT
          </AppText>
          <View style={styles.activeList}>
            {site.activeVehicles?.slice(0, 3).map((vehicleId) => (
              <View key={vehicleId} style={styles.activeChip}>
                <AppText variant="mono" weight="medium" color="primary" style={styles.activeChipText}>
                  {vehicleId}
                </AppText>
              </View>
            ))}
            {activeCount > 3 && (
              <View style={styles.activeChip}>
                <AppText variant="mono" weight="medium" color="muted" style={styles.activeChipText}>
                  +{activeCount - 3} MORE
                </AppText>
              </View>
            )}
          </View>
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
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactIconText: {
    fontSize: 18,
  },
  compactInfo: {
    flex: 1,
  },
  compactMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  headerInfo: {
    flex: 1,
    gap: 2,
  },
  distanceText: {
    marginRight: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#2a2a2a',
    marginVertical: 12,
  },
  description: {
    marginBottom: 12,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'column',
    gap: 2,
    minWidth: '40%',
  },
  coords: {
    fontSize: 10,
  },
  activeVehicles: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
  },
  activeLabel: {
    marginBottom: 8,
  },
  activeList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  activeChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 193, 7, 0.3)',
  },
  activeChipText: {
    fontSize: 11,
  },
});