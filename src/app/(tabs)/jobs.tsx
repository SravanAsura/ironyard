// ============================================
// IRONYARD - Jobs Screen (Premium UI)
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Pressable, Animated } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Badge, Button } from '@/components/ui';
import { BookingCard } from '@/components/BookingCard';
import { useBookingStore } from '@/store';
import { BookingStatus } from '@/types';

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
  const { colors, spacing, radius, typography, shadows, animVariants, duration } = useTheme();
  const { bookings, getActiveBookings, getUpcomingBookings, getPastBookings, filters, setFilters } = useBookingStore();

  const [activeFilter, setActiveFilter] = React.useState<JobFilter>(
    (searchParams.filter as JobFilter) || 'all'
  );

  const [headerAnim] = React.useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: duration.normal,
      useNativeDriver: true,
    }).start();
  }, []);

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

  const handleBookingAction = (action: string, booking: any) => {
    console.log('Booking action:', action, booking.id);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {/* Premium Header */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: headerAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 1],
            }),
          },
        ]}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerText}>
            <Text variant="h2" weight="bold" color="foreground">
              JOBS
            </Text>
            <Text variant="caption" color="muted" style={styles.tagline}>
              SHIFT MANAGEMENT
            </Text>
          </View>
          <View style={styles.headerStats}>
            <Text variant="mono" weight="semibold" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
              {filteredBookings.length}
            </Text>
            <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono }}>
              SHIFTS
            </Text>
          </View>
        </View>
      </Animated.View>

      {/* Filter Tabs */}
      <Card variant="elevated" padding="lg">
        <View style={styles.filterTabs}>
          {FILTERS.map((filter) => (
            <Pressable
              key={filter.key}
              onPress={() => setActiveFilter(filter.key)}
              style={[
                styles.filterTab,
                {
                  backgroundColor: activeFilter === filter.key ? colors.primary : 'transparent',
                  borderColor: activeFilter === filter.key ? colors.primary : colors.border,
                },
              ]}
              android_ripple={{ color: colors.mutedForeground }}
            >
              <View style={styles.filterTabContent}>
                <Text style={styles.filterTabIcon}>{filter.icon}</Text>
                <Text
                  variant="caption"
                  weight="medium"
                  color={activeFilter === filter.key ? 'primaryForeground' : 'foreground'}
                  style={{
                    fontFamily: typography.fontFamily.mono,
                  }}
                >
                  {filter.label}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </Card>

      {/* Active Shift Banner */}
      {activeFilter !== 'past' && activeFilter !== 'upcoming' && getActiveBookings().length > 0 && (
        <Card variant="elevated" padding="lg" style={styles.activeBanner}>
          <View style={styles.activeBannerContent}>
            <Text style={styles.activeBannerIcon}>🔴</Text>
            <View style={styles.activeBannerText}>
              <Text variant="mono" weight="bold" color="foreground" style={{ fontFamily: typography.fontFamily.mono }}>
                LIVE SHIFT IN PROGRESS
              </Text>
              <Text variant="caption" color="muted">
                {getActiveBookings().length} equipment currently on site
              </Text>
            </View>
          </View>
          <Button
            variant="primary"
            size="sm"
            onPress={() => router.push(`/jobs/${getActiveBookings()[0].id}`)}
          >
            VIEW
          </Button>
        </Card>
      )}

      {/* Booking List */}
      {filteredBookings.length === 0 ? (
        <Card variant="elevated" padding="xl" style={styles.emptyCard}>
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
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onPress={() => router.push('/booking/new')}
            >
              BOOK EQUIPMENT
            </Button>
          )}
        </Card>
      ) : (
        <View style={styles.list}>
          {filteredBookings.map((booking, index) => (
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
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  headerText: {
    flex: 1,
  },
  headerStats: {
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterTabContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  filterTabIcon: {
    fontSize: 14,
  },
  activeBanner: {
    marginTop: 4,
  },
  activeBannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  activeBannerText: {
    flex: 1,
  },
  activeBannerIcon: {
    fontSize: 16,
  },
  list: {
    gap: 12,
  },
  emptyCard: {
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