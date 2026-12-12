// ============================================
// IRONYARD - Fleet Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Pressable, TextInput, RefreshControl } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, CardHeader, CardContent, Button, Badge, Select } from '@/components/ui';
import { VehicleCard } from '@/components/VehicleCard';
import { FilterBarNative as FilterBar } from '@/components/FilterBar';
import { useVehicleStore } from '@/store';
import { VehicleType, VehicleStatus } from '@/types';

export default function FleetScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const {
    vehicles,
    getFilteredVehicles,
    filters,
    setFilters,
    clearFilters,
    isLoading,
    selectedVehicle,
  } = useVehicleStore();

  const searchParams = useLocalSearchParams();
  const initialFilter = searchParams.filter as string;

  const filteredVehicles = getFilteredVehicles();
  const hasActiveFilters =
    (filters.type?.length || 0) +
    (filters.status?.length || 0) +
    (filters.minRate !== undefined ? 1 : 0) +
    (filters.maxRate !== undefined ? 1 : 0);

  React.useEffect(() => {
    if (initialFilter === 'available') {
      setFilters({ status: ['available'] });
    }
  }, [initialFilter]);

  const handleTypeChange = (types: VehicleType[]) => setFilters({ type: types });
  const handleStatusChange = (statuses: VehicleStatus[]) => setFilters({ status: statuses });
  const handleRateChange = (min: number, max: number) => setFilters({ minRate: min, maxRate: max });

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={() => {}} colors={[colors.primary]} />
      }
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text variant="h2" weight="bold" color="foreground">
            FLEET
          </Text>
          <Text variant="caption" color="muted" style={styles.tagline}>
            HEAVY EQUIPMENT INVENTORY
          </Text>
        </View>
        <View style={styles.headerRight}>
          <Text variant="mono" weight="semibold" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
            {filteredVehicles.length} / {vehicles.length}
          </Text>
        </View>
      </View>

      {/* Filter Bar */}
      <FilterBar
        selectedTypes={filters.type || []}
        selectedStatuses={filters.status || []}
        onTypeChange={handleTypeChange}
        onStatusChange={handleStatusChange}
        onClearAll={clearFilters}
        minRate={filters.minRate}
        maxRate={filters.maxRate}
        onRateChange={handleRateChange}
        hasActiveFilters={hasActiveFilters > 0}
      />

      {/* Active Filter Tags */}
      {hasActiveFilters > 0 && (
        <View style={styles.activeFilters}>
          {filters.type?.map((t) => (
            <Badge key={t} variant="outline" size="sm" onPress={() => handleTypeChange(filters.type!.filter((x) => x !== t))}>
              {t.toUpperCase()}
            </Badge>
          ))}
          {filters.status?.map((s) => (
            <Badge key={s} variant="outline" size="sm" onPress={() => handleStatusChange(filters.status!.filter((x) => x !== s))}>
              {s.toUpperCase()}
            </Badge>
          ))}
          {filters.minRate !== undefined && (
            <Badge variant="outline" size="sm" onPress={() => setFilters({ minRate: undefined })}>
              MIN ₹{filters.minRate}
            </Badge>
          )}
          {filters.maxRate !== undefined && (
            <Badge variant="outline" size="sm" onPress={() => setFilters({ maxRate: undefined })}>
              MAX ₹{filters.maxRate}
            </Badge>
          )}
          <Pressable onPress={clearFilters} style={styles.clearAll} android_ripple={{ color: colors.mutedForeground }}>
            <Text variant="caption" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
              CLEAR ALL
            </Text>
          </Pressable>
        </View>
      )}

      {/* Vehicle List */}
      {isLoading ? (
        <View style={styles.loading}>
          <Text variant="body" color="muted">LOADING FLEET DATA...</Text>
        </View>
      ) : filteredVehicles.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🚜</Text>
          <Text variant="h4" weight="semibold" color="foreground" style={styles.emptyTitle}>
            NO EQUIPMENT FOUND
          </Text>
          <Text variant="body" color="muted" style={styles.emptyText}>
            {hasActiveFilters > 0
              ? 'Try adjusting your filters to find matching equipment.'
              : 'No equipment available in the fleet.'}
          </Text>
          {hasActiveFilters > 0 && (
            <Pressable onPress={clearFilters} style={styles.clearAllButton} android_ripple={{ color: colors.mutedForeground }}>
              <Text variant="mono" weight="medium" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
                CLEAR FILTERS
              </Text>
            </Pressable>
          )}
        </View>
      ) : (
        <View style={styles.list}>
          {filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onPress={() => router.push(`/fleet/${vehicle.id}`)}
            />
          ))}
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text variant="caption" color="muted" style={styles.footerText}>
          IRONYARD — {vehicles.length} UNITS REGISTERED
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 8,
  },
  headerLeft: {
    gap: 2,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  tagline: {
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: '600',
  },
  activeFilters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    paddingHorizontal: 4,
  },
  clearAll: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  clearAllButton: {
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 8,
  },
  list: {
    gap: 12,
  },
  loading: {
    padding: 48,
    alignItems: 'center',
  },
  emptyState: {
    padding: 48,
    alignItems: 'center',
    gap: 12,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyTitle: {
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    maxWidth: 280,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
    marginTop: 16,
  },
  footerText: {
    fontSize: 10,
    letterSpacing: 1,
  },
});