// ============================================
// IRONYARD - Job/Booking Detail Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Dimensions, Platform, Alert, Linking, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, CardHeader, CardContent, Button, Badge, Avatar, Ionicons } from '@/components/ui';
import { useBookingStore } from '@/store';
import { useVehicleStore } from '@/store';
import { useSiteStore } from '@/store';
import { useAuthStore } from '@/store';
import { useToast } from '@/components/Toast';
import { Booking, BookingStatus, IonIconName } from '@/types';

const THEME_COLORS = {
  background: '#0a0a0a',
  surface: '#14181c',
  border: '#2a2a2a',
  foreground: '#ffffff',
  muted: '#8a867d',
  mutedForeground: '#a0a0a0',
  caution: '#FFB800',
  primary: '#FFB800',
  primaryForeground: '#ffffff',
  warning: '#FFB800',
  destructive: '#ff4444',
  destructiveForeground: '#ffffff',
  success: '#00cc88',
  successForeground: '#ffffff',
  info: '#0088ff',
  textInverse: '#0a0a0a',
};

const THEME_TYPOGRAPHY = {
  fontFamily: {
    mono: 'JetBrainsMono-Regular',
    monoMedium: 'JetBrainsMono-Medium',
    monoBold: 'JetBrainsMono-Bold',
    sans: 'Inter-Regular',
    sansMedium: 'Inter-Medium',
    sansBold: 'Inter-Bold',
  },
  fontSize: {
    xs: 11,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    '2xl': 20,
    '3xl': 24,
    '4xl': 32,
  },
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function JobDetailScreen() {
  const router = useRouter();
  const searchParams = useLocalSearchParams();
  const { bookings, getBookingById, updateBooking } = useBookingStore();
  const { getVehicleById } = useVehicleStore();
  const { getSiteById } = useSiteStore();
  const { user } = useAuthStore();
  const { showToast } = useToast();

  const bookingId = searchParams.id as string;
  const booking = getBookingById(bookingId);
  const vehicle = booking ? getVehicleById(booking.vehicleId) : null;
  const site = booking ? getSiteById(booking.siteId) : null;

  const [showActionSheet, setShowActionSheet] = React.useState(false);
  const [showCancelModal, setShowCancelModal] = React.useState(false);

  if (!booking) {
    return (
      <View style={styles.container}>
        <Text variant="h2" weight="bold" color="foreground" style={styles.centered}>
          JOB NOT FOUND
        </Text>
      </View>
    );
  }

  const isOwner = user?.id === booking.ownerId;
  const isCustomer = user?.id === booking.customerId;
  const canAct = isOwner || isCustomer;

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;
  const formatDateTime = (iso: string) => {
    const date = new Date(iso);
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
  };
  const formatDate = (iso: string) => {
    const date = new Date(iso);
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
  };
  const formatTime = (iso: string) => {
    const date = new Date(iso);
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const getStatusConfig = (status: BookingStatus) => {
    const configs: Record<BookingStatus, { variant: 'success' | 'warning' | 'destructive' | 'info' | 'default'; label: string; icon: IonIconName; color: string }> = {
      pending: { variant: 'warning', label: 'PENDING CONFIRMATION', icon: 'time-outline', color: THEME_COLORS.warning },
      confirmed: { variant: 'info', label: 'CONFIRMED', icon: 'checkmark-circle-outline', color: THEME_COLORS.info },
      active: { variant: 'success', label: 'IN PROGRESS', icon: 'play-circle-outline', color: THEME_COLORS.success },
      completed: { variant: 'default', label: 'COMPLETED', icon: 'checkmark-done-outline', color: THEME_COLORS.muted },
      cancelled: { variant: 'destructive', label: 'CANCELLED', icon: 'close-circle-outline', color: THEME_COLORS.destructive },
      disputed: { variant: 'destructive', label: 'DISPUTED', icon: 'alert-circle-outline', color: THEME_COLORS.destructive },
    };
    return configs[status] || configs.pending;
  };

  const statusConfig = getStatusConfig(booking.status);

  const handleStatusAction = (action: string) => {
    setShowActionSheet(false);
    switch (action) {
      case 'confirm':
        updateBooking(booking.id, { status: 'confirmed' });
        showToast('Booking confirmed', 'success');
        break;
      case 'start':
        updateBooking(booking.id, { status: 'active' });
        showToast('Shift started', 'success');
        break;
      case 'complete':
        updateBooking(booking.id, { status: 'completed' });
        showToast('Shift completed', 'success');
        break;
      case 'cancel':
        setShowCancelModal(true);
        break;
      case 'dispute':
        router.push(`/dispute/new?bookingId=${booking.id}`);
        break;
      case 'chat':
        router.push(`/chat/${isOwner ? booking.customerId : booking.ownerId}`);
        break;
      case 'navigate':
        if (site) {
          const url = `https://www.google.com/maps/dir/?api=1&destination=${site.coordinates.latitude},${site.coordinates.longitude}`;
          Linking.openURL(url);
        }
        break;
    }
  };

  const getAvailableActions = () => {
    const actions = [];
    if (booking.status === 'pending' && isOwner) {
      actions.push({ key: 'confirm', label: 'CONFIRM BOOKING', variant: 'primary' as const, icon: 'checkmark-outline' as const });
    }
    if (booking.status === 'confirmed' && isOwner) {
      actions.push({ key: 'start', label: 'START SHIFT', variant: 'primary' as const, icon: 'play-outline' as const });
    }
    if (booking.status === 'active' && isOwner) {
      actions.push({ key: 'complete', label: 'COMPLETE SHIFT', variant: 'success' as const, icon: 'checkmark-done-outline' as const });
    }
    if (['pending', 'confirmed'].includes(booking.status) && canAct) {
      actions.push({ key: 'cancel', label: 'CANCEL BOOKING', variant: 'destructive' as const, icon: 'close-outline' as const });
    }
    if (booking.status === 'completed' && canAct) {
      actions.push({ key: 'dispute', label: 'RAISE DISPUTE', variant: 'warning' as const, icon: 'warning-outline' as const });
    }
    if (canAct) {
      actions.push({ key: 'chat', label: 'CHAT', variant: 'outline' as const, icon: 'chatbubble-outline' as const });
    }
    if (site) {
      actions.push({ key: 'navigate', label: 'NAVIGATE TO SITE', variant: 'outline' as const, icon: 'navigate-outline' as const });
    }
    return actions;
  };

  const availableActions = getAvailableActions();

  const timelineSteps = [
    { key: 'created', label: 'BOOKED', time: booking.createdAt, completed: true },
    { key: 'confirmed', label: 'CONFIRMED', time: booking.confirmedAt, completed: ['confirmed', 'active', 'completed'].includes(booking.status) },
    { key: 'started', label: 'STARTED', time: booking.startTime, completed: ['active', 'completed'].includes(booking.status) },
    { key: 'completed', label: 'COMPLETED', time: booking.actualEndTime || booking.endTime, completed: booking.status === 'completed' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Status Header */}
        <View style={styles.statusHeader}>
          <View style={styles.statusMain}>
            <View style={styles.statusBadgeContainer}>
              <Badge variant={statusConfig.variant} size="xl" style={styles.statusBadge}>
                <Ionicons name={statusConfig.icon} size={24} color={statusConfig.variant === 'default' ? THEME_COLORS.muted : statusConfig.variant === 'destructive' ? THEME_COLORS.destructiveForeground : statusConfig.variant === 'success' ? THEME_COLORS.successForeground : THEME_COLORS.primaryForeground} style={{ marginRight: 8 }} />
                {statusConfig.label}
              </Badge>
            </View>
            <View style={styles.jobIdRow}>
              <Text variant="mono" weight="bold" color="foreground" style={[styles.jobId, { fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }]}>
                {booking.id}
              </Text>
              <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                CREATED {formatDate(booking.createdAt)}
              </Text>
            </View>
          </View>
          <View style={styles.statusPrice}>
            <Text variant="h2" weight="bold" color="primary" style={styles.priceText}>
              {formatCurrency(booking.totalAmount)}
            </Text>
            <Text variant="caption" color="muted">TOTAL</Text>
          </View>
        </View>

        {/* Timeline */}
        <View style={styles.timelineSection}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            SHIFT TIMELINE
          </Text>
          <View style={styles.timeline}>
            {timelineSteps.map((step, i) => (
              <View key={step.key} style={styles.timelineItem}>
                <View style={styles.timelineLine}>
                  <View
                    style={[
                      styles.timelineDot,
                      step.completed ? styles.timelineDotCompleted : {},
                    ]}
                  />
                  {i < timelineSteps.length - 1 && (
                    <View
                      style={[
                        styles.timelineConnector,
                        step.completed ? styles.timelineConnectorCompleted : {},
                      ]}
                    />
                  )}
                </View>
                <View style={styles.timelineContent}>
                  <Text variant="caption" color="muted" style={styles.timelineLabel}>
                    {step.label}
                  </Text>
                  <Text variant="mono" weight={step.completed ? 'semibold' : 'regular'} color={step.completed ? 'foreground' : 'muted'} style={[styles.timelineTime, { fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }]}>
                    {step.time ? formatDateTime(step.time) : '—'}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Vehicle & Site Cards */}
        <View style={styles.cardsRow}>
          <Card variant="outlined" style={styles.detailCard} onPress={() => vehicle && router.push(`/fleet/${vehicle.id}`)}>
            <View style={styles.cardHeader}>
              <View
                style={[
                  styles.cardIcon,
                  { backgroundColor: getTypeColor(vehicle?.type || '') },
                ]}
              >
                <Ionicons name={getTypeIcon(vehicle?.type || '')} size={22} color="#0a0a0a" />
              </View>
              <View style={styles.cardHeaderText}>
                <Text variant="caption" color="muted" style={styles.cardLabel}>EQUIPMENT</Text>
                <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                  {vehicle?.model || 'N/A'}
                </Text>
              </View>
            </View>
            <View style={styles.cardDetails}>
              <View style={styles.detailRow}>
                <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                  {vehicle?.id}
                </Text>
                <Text variant="mono" weight="medium" color="primary" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                  {formatCurrency(vehicle?.ratePerHour || 0)}/hr
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                  {vehicle?.type?.replace('_', ' ').toUpperCase()}
                </Text>
                <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                  {vehicle?.operatorIncluded ? 'OPERATOR INCLUDED' : 'OPERATOR NOT INCLUDED'}
                </Text>
              </View>
            </View>
          </Card>

          <Card variant="outlined" style={styles.detailCard} onPress={() => site && router.push(`/sites/${site.id}`)}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconSite}>
                <Ionicons name="location-outline" size={22} color={THEME_COLORS.primary} />
              </View>
              <View style={styles.cardHeaderText}>
                <Text variant="caption" color="muted" style={styles.cardLabel}>WORK SITE</Text>
                <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                  {site?.name || 'N/A'}
                </Text>
              </View>
            </View>
            <View style={styles.cardDetails}>
              <Text variant="caption" color="muted" style={styles.siteAddress}>
                {site?.address}
                {site?.city && `, ${site.city}`}
              </Text>
              <View style={styles.detailRow}>
                <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                  {site?.id}
                </Text>
                <Badge variant={site?.geofenceEnabled ? 'success' : 'outline'} size="xs">
                  {site?.geofenceEnabled ? 'GEOFENCED' : 'NO GEOFENCE'}
                </Badge>
              </View>
            </View>
          </Card>
        </View>

        {/* Shift Details */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            SHIFT DETAILS
          </Text>
          <Card variant="outlined" style={styles.detailsCard}>
            <View style={styles.detailGrid}>
              <DetailItem label="START" value={formatDateTime(booking.startTime)} icon="play-outline" />
              <DetailItem label="END" value={formatDateTime(booking.endTime)} icon="stop-outline" />
              <DetailItem label="DURATION" value={`${booking.durationHours} HOURS`} icon="time-outline" />
              <DetailItem label="RATE" value={`${formatCurrency(booking.ratePerHour)}/HR`} icon="cash-outline" />
              <DetailItem label="OPERATOR" value={booking.operatorIncluded ? 'INCLUDED' : 'NOT INCLUDED'} icon="person-outline" />
              <DetailItem label="PLATFORM FEE" value={formatCurrency(booking.platformFee)} icon="card-outline" />
            </View>
          </Card>
        </View>

        {/* Pricing Breakdown */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            PRICING BREAKDOWN
          </Text>
          <Card variant="filled" style={styles.pricingCard}>
            <PricingRow label="BASE CHARGE" value={`${booking.durationHours}h × ${formatCurrency(booking.ratePerHour)}/hr`} amount={formatCurrency(booking.ratePerHour * booking.durationHours)} />
            <PricingRow label="PLATFORM FEE (10%)" value="" amount={formatCurrency(booking.platformFee)} />
            {booking.fuelCharges && booking.fuelCharges > 0 && (
              <PricingRow label="FUEL CHARGES" value="" amount={formatCurrency(booking.fuelCharges)} />
            )}
            {booking.idleCharges && booking.idleCharges > 0 && (
              <PricingRow label="IDLE CHARGES" value="" amount={formatCurrency(booking.idleCharges)} />
            )}
            <PricingRow label="TOTAL" value="" amount={formatCurrency(booking.totalAmount)} total />
            <View style={styles.payoutRow}>
              <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                OWNER PAYOUT (90%)
              </Text>
              <Text variant="mono" weight="semibold" color="success" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                {formatCurrency(booking.ownerPayout)}
              </Text>
            </View>
          </Card>
        </View>

        {/* Participants */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            PARTICIPANTS
          </Text>
          <View style={styles.participantsGrid}>
            <Card variant="outlined" style={styles.participantCard}>
              <View style={styles.participantHeader}>
                <Avatar
                  name={vehicle?.ownerName || 'OWNER'}
                  size="lg"
                  style={styles.participantAvatar}
                />
                <View style={styles.participantInfo}>
                  <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                    {vehicle?.ownerName || 'FLEET OWNER'}
                  </Text>
                  <Text variant="caption" color="muted">EQUIPMENT OWNER</Text>
                </View>
              </View>
              <View style={styles.participantMeta}>
                <View style={styles.participantStat}>
                  <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>RATING</Text>
                  <Text variant="mono" weight="bold" color="warning" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                    {vehicle?.ownerRating?.toFixed(1) || '4.5'} ★
                  </Text>
                </View>
                <View style={styles.participantStat}>
                  <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>REVIEWS</Text>
                  <Text variant="mono" weight="bold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                    {vehicle?.ownerReviews?.length || 127}
                  </Text>
                </View>
              </View>
            </Card>

            <Card variant="outlined" style={styles.participantCard}>
              <View style={styles.participantHeader}>
                <Avatar
                  name={booking.customerId === user?.id ? 'YOU' : 'CUSTOMER'}
                  size="lg"
                  style={styles.participantAvatar}
                />
                <View style={styles.participantInfo}>
                  <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                    {booking.customerId === user?.id ? 'YOU' : 'CUSTOMER'}
                  </Text>
                  <Text variant="caption" color="muted">BOOKER</Text>
                </View>
              </View>
              <View style={styles.participantMeta}>
                <View style={styles.participantStat}>
                  <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>BOOKINGS</Text>
                  <Text variant="mono" weight="bold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                    24
                  </Text>
                </View>
                <View style={styles.participantStat}>
                  <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>RATING</Text>
                  <Text variant="mono" weight="bold" color="warning" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                    4.8 ★
                  </Text>
                </View>
              </View>
            </Card>
          </View>
        </View>

        {/* Notes */}
        {booking.notes && (
          <View style={styles.section}>
            <Text variant="caption" color="muted" style={styles.sectionTitle}>
              NOTES
            </Text>
            <Card variant="filled" style={styles.notesCard}>
              <Text variant="body-sm" color="foreground">{booking.notes}</Text>
            </Card>
          </View>
        )}

        {/* Check-in/out Logs */}
        {booking.checkInTime || booking.checkOutTime ? (
          <View style={styles.section}>
            <Text variant="caption" color="muted" style={styles.sectionTitle}>
              SITE LOGS
            </Text>
            <Card variant="outlined" style={styles.logsCard}>
              {booking.checkInTime && (
                <LogEntry
                  label="CHECK-IN"
                  time={formatDateTime(booking.checkInTime)}
                  location={booking.checkInLocation ? `${booking.checkInLocation.latitude.toFixed(4)}, ${booking.checkInLocation.longitude.toFixed(4)}` : 'GPS'}
                  icon="login-outline"
                  color={THEME_COLORS.success}
                />
              )}
              {booking.checkOutTime && (
                <LogEntry
                  label="CHECK-OUT"
                  time={formatDateTime(booking.checkOutTime)}
                  location={booking.checkOutLocation ? `${booking.checkOutLocation.latitude.toFixed(4)}, ${booking.checkOutLocation.longitude.toFixed(4)}` : 'GPS'}
                  icon="logout-outline"
                  color={THEME_COLORS.info}
                />
              )}
              {booking.photos && booking.photos.length > 0 && (
                <View style={styles.photosRow}>
                  {booking.photos.slice(0, 4).map((photo, i) => (
                    <Image key={i} source={{ uri: photo }} style={styles.thumbPhoto} />
                  ))}
                  {booking.photos.length > 4 && (
                    <View style={[styles.thumbPhoto, styles.thumbMore]}>
                      <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                        +{booking.photos.length - 4}
                      </Text>
                    </View>
                  )}
                </View>
              )}
            </Card>
          </View>
        ) : null}

        {/* Actions */}
        {availableActions.length > 0 && (
          <View style={styles.actionSection}>
            {availableActions.map((action) => (
              <Button
                key={action.key}
                variant={action.variant}
                size="lg"
                fullWidth
                onPress={() => handleStatusAction(action.key)}
                style={styles.actionButton}
              >
                <Ionicons name={action.icon} size={20} style={{ marginRight: 8, color: action.variant === 'primary' || action.variant === 'success' || action.variant === 'destructive' ? '#0a0a0a' : THEME_COLORS.primary }} />
                {action.label}
              </Button>
            ))}
          </View>
        )}

        {/* Cancel Modal */}
        {showCancelModal && (
          <CancelModal
            onClose={() => setShowCancelModal(false)}
            onConfirm={() => {
              updateBooking(booking.id, { status: 'cancelled' });
              showToast('Booking cancelled', 'success');
              setShowCancelModal(false);
            }}
          />
        )}
      </ScrollView>
    </View>
  );
}

const DetailItem = ({ label, value, icon }: { label: string; value: string; icon: IonIconName }) => {
  return (
    <View style={styles.detailItem}>
      <Ionicons name={icon} size={20} color={THEME_COLORS.muted} style={styles.detailIcon} />
      <View style={styles.detailText}>
        <Text variant="caption" color="muted" style={styles.detailLabel}>{label}</Text>
        <Text variant="mono" weight="medium" color="foreground" style={[styles.detailValue, { fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }]}>
          {value}
        </Text>
      </View>
    </View>
  );
};

const PricingRow = ({ label, value, amount, total }: { label: string; value: string; amount: string; total?: boolean }) => {
  return (
    <View style={[styles.pricingRow, total && styles.pricingRowTotal]}>
      <View style={styles.pricingLabel}>
        <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
          {label}
        </Text>
        {value && <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono, fontSize: 10 }}>{value}</Text>}
      </View>
      <Text
        variant={total ? 'h4' : 'mono'}
        weight={total ? 'bold' : 'medium'}
        color={total ? 'primary' : 'foreground'}
        style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}
      >
        {amount}
      </Text>
    </View>
  );
};

const LogEntry = ({ label, time, location, icon, color }: { label: string; time: string; location: string; icon: IonIconName; color: string }) => {
  return (
    <View style={styles.logEntry}>
      <View style={[styles.logIcon, { backgroundColor: `${color}20` }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <View style={styles.logContent}>
        <View style={styles.logHeader}>
          <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
            {label}
          </Text>
          <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono, color: color as any }}>
            {time}
          </Text>
        </View>
        <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
          LOCATION: {location}
        </Text>
      </View>
    </View>
  );
};

const CancelModal = ({ onClose, onConfirm }: { onClose: () => void; onConfirm: () => void }) => {
  return (
    <View style={styles.modalOverlay} onTouchStart={onClose}>
      <View style={styles.modalContent} onTouchStart={(e) => e.stopPropagation()}>
        <Text variant="h3" weight="bold" color="foreground" style={styles.modalTitle}>
          CANCEL BOOKING
        </Text>
        <Text variant="body" color="muted" style={styles.modalText}>
          This will cancel the booking and release the equipment. Any advance payment will be refunded per cancellation policy.
        </Text>
        <View style={styles.modalActions}>
          <Button variant="outline" size="md" fullWidth onPress={onClose}>
            KEEP BOOKING
          </Button>
          <Button variant="destructive" size="md" fullWidth onPress={onConfirm}>
            CONFIRM CANCELLATION
          </Button>
        </View>
      </View>
    </View>
  );
};

function getTypeIcon(type: string) {
  const icons: Record<string, IonIconName> = {
    excavator: 'construct-outline',
    tractor: 'tractor-outline',
    lorry: 'truck-outline',
    jcb: 'construct-outline',
    crane: 'construct-outline',
    bulldozer: 'construct-outline',
    loader: 'construct-outline',
    dumper: 'truck-outline',
    roller: 'construct-outline',
    paver: 'construct-outline',
  };
  return icons[type] || 'construct-outline';
}

function getTypeColor(type: string) {
  const typeColors: Record<string, string> = {
    excavator: '#FF6B35',
    tractor: '#4ECDC4',
    lorry: '#FFD93D',
    jcb: '#FF6B35',
    crane: '#6C5CE7',
    bulldozer: '#E17055',
    loader: '#00B894',
    dumper: '#FFD93D',
    roller: '#A29BFE',
    paver: '#FD79A8',
  };
  return typeColors[type] || '#FFC107';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollView: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderColor: '#2a2a2a',
  },
  statusMain: {
    flex: 1,
    gap: 4,
  },
  statusBadgeContainer: {},
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  jobIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  jobId: {
    fontSize: 14,
  },
  statusPrice: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
  },
  timelineSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: '#2a2a2a',
  },
  sectionTitle: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    letterSpacing: 1,
    marginLeft: 4,
    marginBottom: 16,
  },
  timeline: {
    gap: 0,
  },
  timelineItem: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  timelineLine: {
    width: 24,
    alignItems: 'center',
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2a2a2a',
    borderWidth: 2,
    borderColor: '#333',
  },
  timelineDotCompleted: {
    backgroundColor: THEME_COLORS.primary,
    borderColor: THEME_COLORS.primary,
  },
  timelineConnector: {
    flex: 1,
    width: 2,
    backgroundColor: '#2a2a2a',
    marginLeft: 5,
  },
  timelineConnectorCompleted: {
    backgroundColor: THEME_COLORS.primary,
  },
  timelineContent: {
    flex: 1,
    paddingLeft: 12,
  },
  timelineLabel: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    fontSize: 10,
    letterSpacing: 1,
  },
  timelineTime: {
    marginTop: 2,
    fontSize: 12,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  detailCard: {
    flex: 1,
    gap: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardIconSite: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardHeaderText: {
    flex: 1,
    gap: 2,
  },
  cardLabel: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    fontSize: 9,
    letterSpacing: 1,
  },
  cardDetails: {
    gap: 4,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  siteAddress: {
    lineHeight: 18,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 12,
  },
  detailsCard: {
    padding: 12,
  },
  detailGrid: {
    gap: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  detailIcon: {
    width: 28,
    textAlign: 'center',
  },
  detailText: {
    flex: 1,
    gap: 2,
  },
  detailLabel: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    fontSize: 9,
    letterSpacing: 1,
  },
  detailValue: {
    fontSize: 13,
  },
  pricingCard: {
    padding: 16,
    gap: 10,
  },
  pricingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  pricingRowTotal: {
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
    paddingTop: 12,
    marginTop: 4,
  },
  pricingLabel: {
    gap: 2,
  },
  payoutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    marginTop: 4,
  },
  participantsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  participantCard: {
    flex: 1,
    padding: 14,
    gap: 12,
  },
  participantHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  participantAvatar: {
    flexShrink: 0,
  },
  participantInfo: {
    gap: 2,
  },
  participantMeta: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
  },
  participantStat: {
    alignItems: 'center',
    gap: 2,
  },
  notesCard: {
    padding: 16,
  },
  logsCard: {
    gap: 12,
  },
  logEntry: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 8,
  },
  logIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  logContent: {
    flex: 1,
    gap: 2,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  photosRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  thumbPhoto: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  thumbMore: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
    borderWidth: 1,
    borderColor: '#2a2a2a',
    borderStyle: 'dashed',
  },
  actionSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 10,
  },
  actionButton: {},
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    zIndex: 1000,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#121212',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    padding: 24,
    gap: 16,
  },
  modalTitle: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    textAlign: 'center',
  },
  modalText: {
    textAlign: 'center',
    lineHeight: 22,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
});