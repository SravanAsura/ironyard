// ============================================
// IRONYARD - Home Screen (Premium UI)
// Industrial/Construction Theme with Elevated Design System
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Pressable, RefreshControl, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, CardHeader, CardContent, Button, Badge, Avatar } from '@/components/ui';
import { VehicleCard } from '@/components/VehicleCard';
import { SiteCard } from '@/components/SiteCard';
import { BookingCard } from '@/components/BookingCard';
import { useVehicleStore } from '@/store';
import { useBookingStore } from '@/store';
import { useSiteStore } from '@/store';
import { useAuthStore } from '@/store';

export default function HomeScreen() {
  const router = useRouter();
  const { colors, spacing, typography, radius, shadows, gradients, elevation, animation } = useTheme();
  const { vehicles, getAvailableVehicles, getFilteredVehicles, filters, setFilters, clearFilters } = useVehicleStore();
  const { bookings, getActiveBookings, getUpcomingBookings } = useBookingStore();
  const { sites, getActiveSites } = useSiteStore();
  const { user } = useAuthStore();

  const availableVehicles = getAvailableVehicles();
  const activeBookings = getActiveBookings();
  const upcomingBookings = getUpcomingBookings();
  const activeSites = getActiveSites();

  const [refreshing, setRefreshing] = React.useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const activeFiltersCount =
    (filters.type?.length || 0) +
    (filters.status?.length || 0);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={[colors.primary]} />
      }
      contentContainerStyle={styles.content}
    >
      {/* Header with Gradient Accent */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text variant="h2" weight="bold" color="foreground">
            IRONYARD
          </Text>
          <Text variant="caption" color="muted" style={styles.tagline}>
            HEAVY EQUIPMENT MARKETPLACE
          </Text>
        </View>
        <View style={styles.headerRight}>
          {user && (
            <View style={styles.userInfo}>
              <Text variant="caption" color="muted" style={styles.userRole}>
                {user.role.toUpperCase()}
              </Text>
              <Text variant="mono" weight="semibold" color="foreground" style={styles.userName}>
                {user.name}
              </Text>
            </View>
          )}
          <Avatar name={user?.name} size="md" status="online" />
        </View>
      </View>

      {/* Quick Stats with Gradient Cards */}
      <View style={styles.statsGrid}>
        <StatCard
          label="AVAILABLE"
          value={availableVehicles.length}
          unit="UNITS"
          icon="🚜"
          color={colors.success}
          onPress={() => router.push('/fleet?filter=available')}
        />
        <StatCard
          label="ACTIVE JOBS"
          value={activeBookings.length}
          unit="SHIFTS"
          icon="🔄"
          color={colors.warning}
          onPress={() => router.push('/jobs?filter=active')}
        />
        <StatCard
          label="UPCOMING"
          value={upcomingBookings.length}
          unit="BOOKINGS"
          icon="📅"
          color={colors.info}
          onPress={() => router.push('/jobs?filter=upcoming')}
        />
        <StatCard
          label="ACTIVE SITES"
          value={activeSites.length}
          unit="LOCATIONS"
          icon="🏗️"
          color={colors.primary}
          onPress={() => router.push('/sites')}
        />
      </View>

      {/* Active Booking Banner */}
      {activeBookings.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="h4" weight="semibold" color="foreground">
              LIVE SHIFTS
            </Text>
            <Badge variant="success" size="sm" dot>
              {activeBookings.length} ACTIVE
            </Badge>
          </View>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.cardScroll}>
            {activeBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} compact={true} onPress={() => router.push(`/jobs/${booking.id}`)} />
            ))}
          </ScrollView>
        </View>
      )}

      {/* Upcoming Bookings */}
      {upcomingBookings.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="h4" weight="semibold" color="foreground">
              UPCOMING
            </Text>
            <Pressable onPress={() => router.push('/jobs?filter=upcoming')} style={styles.viewAllWrapper}>
              <Text variant="caption" weight="medium" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
                VIEW ALL
              </Text>
            </Pressable>
          </View>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.cardScroll}>
            {upcomingBookings.slice(0, 3).map((booking) => (
              <BookingCard key={booking.id} booking={booking} compact={true} onPress={() => router.push(`/jobs/${booking.id}`)} />
            ))}
          </ScrollView>
        </View>
      )}

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text variant="h4" weight="semibold" color="foreground" style={styles.sectionTitle}>
          QUICK ACTIONS
        </Text>
        <View style={styles.actionsGrid}>
          <ActionCard
            icon="➕"
            label="NEW BOOKING"
            description="Book equipment for your site"
            color={colors.primary}
            onPress={() => router.push('/booking/new')}
          />
          <ActionCard
            icon="🏗️"
            label="ADD SITE"
            description="Register a new work site"
            color={colors.info}
            onPress={() => router.push('/sites/new')}
          />
          <ActionCard
            icon="📊"
            label="REPORTS"
            description="View utilization & costs"
            color={colors.success}
            onPress={() => router.push('/reports')}
          />
          <ActionCard
            icon="⚙️"
            label="SETTINGS"
            description="Manage account & preferences"
            color={colors.mutedForeground}
            onPress={() => router.push('/profile')}
          />
        </View>
      </View>

      {/* Available Equipment */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text variant="h4" weight="semibold" color="foreground">
            AVAILABLE EQUIPMENT
          </Text>
          <Pressable onPress={() => router.push('/fleet')} style={styles.viewAllWrapper}>
            <Text variant="caption" weight="medium" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
              VIEW ALL {availableVehicles.length}
            </Text>
          </Pressable>
        </View>
        {activeFiltersCount > 0 && (
          <View style={styles.activeFilters}>
            {filters.type?.map((t) => (
              <Badge key={t} variant="outline" size="sm" onPress={() => setFilters({ type: filters.type!.filter((x) => x !== t) })}>
                {t.toUpperCase()}
              </Badge>
            ))}
            {filters.status?.map((s) => (
              <Badge key={s} variant="outline" size="sm" onPress={() => setFilters({ status: filters.status!.filter((x) => x !== s) })}>
                {s.toUpperCase()}
              </Badge>
            ))}
            <Pressable onPress={clearFilters} style={styles.clearFilters}>
              <Text variant="caption" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
                CLEAR ALL
              </Text>
            </Pressable>
          </View>
        )}
        <View style={styles.vehicleGrid}>
          {availableVehicles.slice(0, 4).map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} compact={true} onPress={() => router.push(`/fleet/${vehicle.id}`)} />
          ))}
        </View>
      </View>

      {/* Active Sites */}
      {activeSites.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="h4" weight="semibold" color="foreground">
              YOUR SITES
            </Text>
            <Pressable onPress={() => router.push('/sites')} style={styles.viewAllWrapper}>
              <Text variant="caption" weight="medium" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
                VIEW ALL
              </Text>
            </Pressable>
          </View>
          <View style={styles.siteList}>
            {activeSites.slice(0, 3).map((site) => (
              <SiteCard key={site.id} site={site} compact={true} onPress={() => router.push(`/sites/${site.id}`)} />
            ))}
          </View>
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text variant="caption" color="muted" style={styles.footerText}>
          IRONYARD v1.0.0 — BUILT FOR HEAVY INDUSTRY
        </Text>
        <Text variant="caption" color="muted" style={styles.footerText}>
          SECURE • ESCROW • COMPLIANT
        </Text>
      </View>
    </ScrollView>
  );
}

// ============================================
// Sub-components
// ============================================

interface StatCardProps {
  label: string;
  value: number;
  unit: string;
  icon: string;
  color: string;
  onPress: () => void;
}

const StatCard = ({ label, value, unit, icon, color, onPress }: StatCardProps) => {
  const { colors, spacing, radius, typography, shadows, elevation } = useTheme();

  return (
    <Pressable onPress={onPress} style={styles.statCardOuter}>
      <View style={[styles.statCard, { backgroundColor: colors.bgCard, borderColor: `${color}40` }]}>
        <View style={[styles.statIcon, { backgroundColor: `${color}15`, borderColor: `${color}40` }]}>
          <Text style={styles.statIconText}>{icon}</Text>
        </View>
        <View style={styles.statContent}>
          <View style={styles.statValueRow}>
            <Text variant="display" weight="bold" color="foreground" style={{ fontFamily: typography.fontFamily.mono }}>
              {value}
            </Text>
            <Text variant="caption" weight="medium" color="muted" style={styles.statUnit}>
              {unit}
            </Text>
          </View>
          <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            {label}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

interface ActionCardProps {
  icon: string;
  label: string;
  description: string;
  color: string;
  onPress: () => void;
}

const ActionCard = ({ icon, label, description, color, onPress }: ActionCardProps) => {
  const { colors, spacing, radius, typography, shadows } = useTheme();

  return (
    <Pressable onPress={onPress} style={styles.actionCardOuter}>
      <View style={[styles.actionCard, { borderColor: `${color}40` }]}>
        <View style={[styles.actionIcon, { backgroundColor: `${color}15` }]}>
          <Text style={styles.actionIconText}>{icon}</Text>
        </View>
        <View style={styles.actionContent}>
          <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: typography.fontFamily.mono, fontSize: 13 }}>
            {label}
          </Text>
          <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono, fontSize: 10 }}>
            {description}
          </Text>
        </View>
        <View style={[styles.actionArrow, { borderColor: color }]}>
          <Text style={[styles.actionArrowText, { color }]}>›</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    gap: 24,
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  userInfo: {
    alignItems: 'flex-end',
  },
  userRole: {
    fontSize: 9,
    letterSpacing: 1,
  },
  userName: {
    fontSize: 14,
  },
  tagline: {
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCardOuter: {
    flex: 1,
    minWidth: '45%',
  },
  statCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  statIconText: {
    fontSize: 20,
  },
  statContent: {
    flex: 1,
    gap: 2,
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  statUnit: {
    marginTop: 4,
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    marginBottom: 4,
  },
  viewAllWrapper: {
    paddingHorizontal: 4,
  },
  cardScroll: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 4,
  },
  activeFilters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  clearFilters: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  vehicleGrid: {
    gap: 12,
  },
  siteList: {
    gap: 8,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCardOuter: {
    flex: 1,
    minWidth: '45%',
  },
  actionCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIconText: {
    fontSize: 20,
  },
  actionContent: {
    flex: 1,
    gap: 2,
  },
  actionArrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionArrowText: {
    fontSize: 18,
  },
  footer: {
    alignItems: 'center',
    gap: 4,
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