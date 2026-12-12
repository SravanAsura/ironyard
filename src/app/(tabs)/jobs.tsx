// ============================================
// IRONYARD - Jobs Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Pressable, RefreshControl } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, CardHeader, CardContent, Badge, Button } from '@/components/ui';
import { BookingCard } from '@/components/BookingCard';
import { useBookingStore } from '@/store';
import { BookingStatus } from '@/types';
import { colors } from '@/styles/theme';

type JobFilter = 'all' | 'active' | 'upcoming' | 'past';

const FILTERS: { key: JobFilter; label: string; icon: string }[] = [
  { key: 'all', label: 'ALL', icon: '📋' },
  { key: 'active', label: 'ACTIVE', icon: '🔄' },
  { key: 'upcoming', label: 'UPCOMING', icon: '📅' },
  { key: 'past', label: 'HISTORY', icon: '📦' },
];

const STATUS_COLORS: Record<BookingStatus, string> = {
  pending: '#f59e0b',
  confirmed: '#3b82f6',
  active: '#10b981',
  completed: '#6366f1',
  cancelled: '#ef4444',
  disputed: '#f97316',
};

export default function JobsScreen() {
  const router = useRouter();
  const searchParams = useLocalSearchParams();
  const { colors, spacing, typography } = useTheme();
  const { bookings, getActiveBookings, getUpcomingBookings, getPastBookings, filters, setFilters } = useBookingStore();

  const [activeFilter, setActiveFilter] = React.useState<JobFilter>(
    (searchParams.filter as JobFilter) || 'all'
  );

  const getFilteredBookings = () => {
    switch (activeFilter) {
      case 'active':
        return getActiveBookings();
      case 'upcoming':
        return getUpcomingBookings();
      case 'past':
        return getPastBookings();
      default:
        return [...bookings].sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
    }
  };

  const filteredBookings = getFilteredBookings();

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text variant="h2" weight="bold" color="foreground">
            JOBS
          </Text>
          <Text variant="caption" color="muted" style={styles.tagline}>
            SHIFT MANAGEMENT
          </Text>
        </View>
        <View style={styles.headerRight}>
          <Text variant="mono" weight="semibold" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
            {filteredBookings.length} SHIFTS
          </Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        {FILTERS.map((filter) => (
          <Pressable
            key={filter.key}
            onPress={() => setActiveFilter(filter.key)}
            style={[
              styles.filterTab,
              activeFilter === filter.key && styles.filterTabActive,
            ]}
            android_ripple={{ color: colors.mutedForeground }}
          >
            <View style={styles.filterTabContent}>
              <Text style={styles.filterTabIcon}>{filter.icon}</Text>
              <Text
                variant="caption"
                weight="medium"
                color={activeFilter === filter.key ? 'primary' : 'foreground'}
                style={{
                  fontFamily: typography.fontFamily.mono,
                  color: activeFilter === filter.key ? colors.primary : colors.foreground,
                }}
              >
                {filter.label}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>

      {/* Active Shift Banner */}
      {activeFilter !== 'past' && activeFilter !== 'upcoming' && getActiveBookings().length > 0 && (
        <View style={styles.activeBanner}>
          <Text style={styles.activeBannerIcon}>🔴</Text>
          <View style={styles.activeBannerContent}>
            <Text variant="mono" weight="bold" color="foreground" style={{ fontFamily: typography.fontFamily.mono }}>
              LIVE SHIFT IN PROGRESS
            </Text>
            <Text variant="caption" color="muted">
              {getActiveBookings().length} equipment currently on site
            </Text>
          </View>
          <Pressable
            onPress={() => router.push(`/jobs/${getActiveBookings()[0].id}`)}
            style={styles.activeBannerAction}
            android_ripple={{ color: colors.mutedForeground }}
          >
            <Text variant="caption" weight="medium" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
              VIEW
            </Text>
          </Pressable>
        </View>
      )}

      {/* Booking List */}
      {filteredBookings.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>
            {activeFilter === 'active' ? '🔄' : activeFilter === 'upcoming' ? '📅' : '📦'}
          </Text>
          <Text variant="h4" weight="semibold" color="foreground" style={styles.emptyTitle}>
            NO {activeFilter.toUpperCase()} SHIFTS
          </Text>
          <Text variant="body" color="muted" style={styles.emptyText}>
            {activeFilter === 'active'
              ? 'No equipment currently on site.'
              : activeFilter === 'upcoming'
              ? 'No upcoming bookings scheduled.'
              : 'No completed or cancelled shifts yet.'}
          </Text>
          {(activeFilter === 'active' || activeFilter === 'upcoming') && (
            <Pressable
              onPress={() => router.push('/booking/new')}
              style={styles.emptyAction}
              android_ripple={{ color: colors.mutedForeground }}
            >
              <Text variant="mono" weight="medium" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
                BOOK EQUIPMENT
              </Text>
            </Pressable>
          )}
        </View>
      ) : (
        <View style={styles.list}>
          {filteredBookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onPress={() => router.push(`/jobs/${booking.id}`)}
              showActions={activeFilter === 'active' || activeFilter === 'upcoming'}
              onActionPress={(action, b) => handleBookingAction(action, b)}
            />
          ))}
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text variant="caption" color="muted" style={styles.footerText}>
          IRONYARD — {bookings.length} TOTAL BOOKINGS
        </Text>
      </View>
    </ScrollView>
  );
}

const handleBookingAction = (action: string, booking: any) => {
  // Handle booking actions (confirm, start, complete, cancel)
  console.log('Booking action:', action, booking.id);
  // Would integrate with API here
};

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
  filterTabs: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 4,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    backgroundColor: '#121212',
  },
  filterTabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterTabContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  filterTabIcon: {
    fontSize: 14,
  },
  activeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  activeBannerIcon: {
    fontSize: 24,
  },
  activeBannerContent: {
    flex: 1,
    gap: 2,
  },
  activeBannerAction: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  list: {
    gap: 12,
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
  emptyAction: {
    marginTop: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: colors.primary,
    borderRadius: 8,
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