// ============================================
// IRONYARD - Booking Card Component
// ============================================

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Card, Badge, Text as AppText } from './ui';
import { useTheme } from '@/hooks/useTheme';
import { Booking, BookingStatus } from '@/types';
import { colors } from '@/styles/theme';

interface BookingCardProps {
  booking: Booking;
  onPress?: () => void;
  compact?: boolean;
  showActions?: boolean;
  onActionPress?: (action: string, booking: Booking) => void;
}

const STATUS_CONFIG: Record<BookingStatus, { variant: BadgeProps['variant']; label: string; icon: string }> = {
  pending: { variant: 'warning', label: 'PENDING', icon: '⏳' },
  confirmed: { variant: 'info', label: 'CONFIRMED', icon: '✅' },
  active: { variant: 'success', label: 'ACTIVE', icon: '🔄' },
  completed: { variant: 'default', label: 'COMPLETED', icon: '✓' },
  cancelled: { variant: 'destructive', label: 'CANCELLED', icon: '✕' },
  disputed: { variant: 'destructive', label: 'DISPUTED', icon: '⚠️' },
};

type BadgeProps = {
  variant?: 'default' | 'success' | 'warning' | 'destructive' | 'info' | 'outline';
};

export const BookingCard = ({
  booking,
  onPress,
  compact = false,
  showActions = false,
  onActionPress,
}: BookingCardProps) => {
  const { colors, spacing, typography } = useTheme();
  const statusConfig = STATUS_CONFIG[booking.status];

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getDurationLabel = () => {
    if (booking.durationHours >= 24) {
      const days = Math.floor(booking.durationHours / 24);
      const hours = booking.durationHours % 24;
      return hours > 0 ? `${days}d ${hours}h` : `${days}d`;
    }
    return `${booking.durationHours}h`;
  };

  if (compact) {
    return (
      <Pressable onPress={onPress} style={styles.compactContainer} android_ripple={{ color: colors.mutedForeground }}>
        <View style={styles.compactRow}>
          <View style={styles.compactStatus}>
            <Text style={styles.compactStatusIcon}>{statusConfig.icon}</Text>
          </View>
          <View style={styles.compactInfo}>
            <AppText variant="mono" weight="semibold" color="foreground">
              {booking.id}
            </AppText>
            <AppText variant="caption" color="muted">
              {formatDate(booking.startTime)} • {formatTime(booking.startTime)}–{formatTime(booking.endTime)}
            </AppText>
          </View>
          <View style={styles.compactMeta}>
            <AppText variant="mono" weight="semibold" color="primary">
              {formatCurrency(booking.totalAmount)}
            </AppText>
            <Badge variant={statusConfig.variant} size="sm">
              {statusConfig.label}
            </Badge>
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Card variant="outlined" onPress={onPress} padding="md">
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <AppText variant="mono" weight="semibold" color="foreground" style={styles.bookingId}>
            {booking.id}
          </AppText>
          <Badge variant={statusConfig.variant} size="sm" dot>
            {statusConfig.label}
          </Badge>
        </View>
        <View style={styles.headerRight}>
          <AppText variant="mono" weight="bold" color="primary" style={styles.amount}>
            {formatCurrency(booking.totalAmount)}
          </AppText>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.scheduleRow}>
        <View style={styles.scheduleItem}>
          <AppText variant="caption" color="muted">START</AppText>
          <View style={styles.scheduleValue}>
            <AppText variant="mono" weight="medium" color="foreground">
              {formatDate(booking.startTime)}
            </AppText>
            <AppText variant="caption" weight="medium" color="foreground">
              {formatTime(booking.startTime)}
            </AppText>
          </View>
        </View>
        <View style={styles.scheduleDivider} />
        <View style={styles.scheduleItem}>
          <AppText variant="caption" color="muted">END</AppText>
          <View style={styles.scheduleValue}>
            <AppText variant="mono" weight="medium" color="foreground">
              {formatDate(booking.endTime)}
            </AppText>
            <AppText variant="caption" weight="medium" color="foreground">
              {formatTime(booking.endTime)}
            </AppText>
          </View>
        </View>
        <View style={styles.scheduleDivider} />
        <View style={styles.scheduleItem}>
          <AppText variant="caption" color="muted">DURATION</AppText>
          <AppText variant="mono" weight="semibold" color="primary" style={styles.duration}>
            {getDurationLabel()}
          </AppText>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.detailsGrid}>
        <View style={styles.detailItem}>
          <AppText variant="caption" color="muted">VEHICLE</AppText>
          <AppText variant="mono" weight="medium" color="foreground">
            {booking.vehicleId}
          </AppText>
        </View>
        <View style={styles.detailItem}>
          <AppText variant="caption" color="muted">SITE</AppText>
          <AppText variant="mono" weight="medium" color="foreground">
            {booking.siteId}
          </AppText>
        </View>
        <View style={styles.detailItem}>
          <AppText variant="caption" color="muted">RATE</AppText>
          <AppText variant="mono" weight="medium" color="foreground">
            ₹{booking.ratePerHour.toLocaleString('en-IN')}/hr
          </AppText>
        </View>
        <View style={styles.detailItem}>
          <AppText variant="caption" color="muted">PLATFORM FEE</AppText>
          <AppText variant="mono" weight="medium" color="foreground">
            {formatCurrency(booking.platformFee)}
          </AppText>
        </View>
      </View>

      {booking.actualStartTime && (
        <View style={styles.actualTimes}>
          <View style={styles.actualItem}>
            <AppText variant="caption" color="muted">ACTUAL START</AppText>
            <AppText variant="mono" weight="medium" color="success">
              {formatTime(booking.actualStartTime)}
            </AppText>
          </View>
          {booking.actualEndTime && (
            <View style={styles.actualItem}>
              <AppText variant="caption" color="muted">ACTUAL END</AppText>
              <AppText variant="mono" weight="medium" color="success">
                {formatTime(booking.actualEndTime)}
              </AppText>
            </View>
          )}
        </View>
      )}

      {showActions && booking.status !== 'completed' && booking.status !== 'cancelled' && (
        <View style={styles.actions}>
          {booking.status === 'pending' && (
            <>
              <Pressable
                onPress={() => onActionPress?.('confirm', booking)}
                style={styles.actionButton}
              >
                <AppText variant="mono" weight="medium" color="primary">
                  CONFIRM
                </AppText>
              </Pressable>
              <Pressable
                onPress={() => onActionPress?.('cancel', booking)}
                style={[styles.actionButton, styles.actionButtonDestructive]}
              >
                <AppText variant="mono" weight="medium" color="destructive">
                  CANCEL
                </AppText>
              </Pressable>
            </>
          )}
          {booking.status === 'confirmed' && (
            <>
              <Pressable
                onPress={() => onActionPress?.('start', booking)}
                style={[styles.actionButton, styles.actionButtonPrimary]}
              >
                <AppText variant="mono" weight="medium" color="primaryForeground">
                  START SHIFT
                </AppText>
              </Pressable>
              <Pressable
                onPress={() => onActionPress?.('cancel', booking)}
                style={[styles.actionButton, styles.actionButtonDestructive]}
              >
                <AppText variant="mono" weight="medium" color="destructive">
                  CANCEL
                </AppText>
              </Pressable>
            </>
          )}
          {booking.status === 'active' && (
            <Pressable
              onPress={() => onActionPress?.('complete', booking)}
              style={[styles.actionButton, styles.actionButtonPrimary, styles.actionButtonFull]}
            >
              <AppText variant="mono" weight="medium" color="primaryForeground">
                COMPLETE SHIFT
              </AppText>
            </Pressable>
          )}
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
  compactStatus: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactStatusIcon: {
    fontSize: 16,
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
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  bookingId: {
    fontSize: 14,
  },
  amount: {
    fontSize: 18,
  },
  divider: {
    height: 1,
    backgroundColor: '#2a2a2a',
    marginVertical: 12,
  },
  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  scheduleItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  scheduleDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#2a2a2a',
  },
  scheduleValue: {
    alignItems: 'center',
    gap: 2,
  },
  duration: {
    fontSize: 14,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'column',
    gap: 2,
    minWidth: '40%',
  },
  actualTimes: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
    padding: 10,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  actualItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
  },
  actionButtonPrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  actionButtonDestructive: {
    borderColor: colors.destructive,
  },
  actionButtonFull: {
    flex: 1,
  },
});