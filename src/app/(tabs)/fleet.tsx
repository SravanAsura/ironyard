// ============================================
// IRONYARD - Fleet Screen (Premium UI)
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Pressable, RefreshControl, Animated } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Badge, Select } from '@/components/ui';
import { VehicleCard } from '@/components/VehicleCard';
import { FilterBarNative as FilterBar } from '@/components/FilterBar';
import { useVehicleStore } from '@/store';
import { VehicleType, VehicleStatus } from '@/types';

export default function FleetScreen() {
  const router = useRouter();
  const { colors, spacing, radius, typography, shadows, animVariants, interactions } = useTheme();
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

  const [fabScale] = React.useState(new Animated.Value(1));

  React.useEffect(() => {
    if (initialFilter === 'available') {
      setFilters({ status: ['available'] });
    }
  }, [initialFilter]);

  const handleTypeChange = (types: VehicleType[]) => setFilters({ type: types });
  const handleStatusChange = (statuses: VehicleStatus[]) => setFilters({ status: statuses });
  const handleRateChange = (min: number, max: number) => setFilters({ minRate: min, maxRate: max });

  const handleAddVehicle = () => {
    Animated.spring(fabScale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(fabScale, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    });
    router.push('/fleet/add');
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={() => {}} colors={[colors.primary]} />
      }
      contentContainerStyle={styles.content}
    >
      {/* Premium Header */}
      <Card variant="elevated" padding="lg" style={styles.headerCard}>
        <View style={styles.headerContent}>
          <View style={styles.headerText}>
            <Text variant="h2" weight="bold" color="foreground">
              FLEET
            </Text>
            <Text variant="caption" color="muted" style={styles.tagline}>
              HEAVY EQUIPMENT INVENTORY
            </Text>
          </View>
          <View style={styles.headerStats}>
            <Text variant="mono" weight="semibold" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
              {filteredVehicles.length} / {vehicles.length}
            </Text>
            <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono }}>
              UNITS
            </Text>
          </View>
        </View>
      </Card>

      {/* Filter Bar */}
      <Card variant="elevated" padding="lg">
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
      </Card>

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
          <View style={styles.spinner} />
          <Text variant="body" color="muted">LOADING FLEET DATA...</Text>
        </View>
      ) : filteredVehicles.length === 0 ? (
        <Card variant="elevated" padding="xl" style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>{hasActiveFilters > 0 ? '🔍' : '🚜'}</Text>
          <Text variant="h4" weight="semibold" color="foreground" style={styles.emptyTitle}>
            {hasActiveFilters > 0 ? 'NO MATCHES FOUND' : 'NO EQUIPMENT AVAILABLE'}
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
        </Card>
      ) : (
        <View style={styles.list}>
          {filteredVehicles.map((vehicle, index) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onPress={() => router.push(`/fleet/${vehicle.id}`)}
            />
          ))}
        </View>
      )}

      {/* Floating Action Button */}
      <Animated.View
        style={[
          styles.fab,
          {
            transform: [{ scale: fabScale }],
          },
        ]}
      >
        <Pressable onPress={handleAddVehicle} style={styles.fabButton}>
          <Text style={styles.fabIcon}>+</Text>
        </Pressable>
      </Animated.View>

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
  headerCard: {
    marginBottom: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerText: {
    flex: 1,
  },
  headerStats: {
    alignItems: 'flex-end',
    gap: 4,
  },
  tagline: {
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: '600',
    marginTop: 2,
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
  emptyCard: {
    marginHorizontal: 16,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyText: {
    textAlign: 'center',
    maxWidth: 280,
    marginBottom: 16,
  },
  list: {
    gap: 12,
    marginBottom: 120,
  },
  loading: {
    padding: 48,
    alignItems: 'center',
    gap: 16,
  },
  spinner: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#ffb800',
  },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 32,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ffb800',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabButton: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabIcon: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#14181c',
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