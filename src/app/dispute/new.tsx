// ============================================
// IRONYARD - New Dispute Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, TextInput, Alert, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Badge, Select, Input, Icon } from '@/components/ui';
import { useBookingStore } from '@/store';
import { useAuthStore } from '@/store';
import { useToast } from '@/components/Toast';
import { Booking } from '@/types';

const THEME_COLORS = {
  background: '#0a0a0a',
  surface: '#14181c',
  surfaceElevated: '#1a1f26',
  border: '#2a2a2a',
  borderFocus: '#FFB800',
  foreground: '#ffffff',
  mutedForeground: '#a0a0a0',
  caution: '#FFB800',
  cautionSoft: '#3d3400',
  textInverse: '#0a0a0a',
  danger: '#ff4444',
  dangerSoft: '#3d1a1a',
  success: '#00cc88',
  successSoft: '#003d2a',
  info: '#0088ff',
  infoSoft: '#001a3d',
  primary: '#FFB800',
  primaryForeground: '#0a0a0a',
  primarySoft: '#3d3400',
  destructive: '#ff4444',
  destructiveForeground: '#ffffff',
  destructiveSoft: '#3d1a1a',
  warning: '#FFB800',
  warningForeground: '#0a0a0a',
  warningSoft: '#3d3400',
  muted: '#6b6b6b',
};

const THEME_TYPOGRAPHY = {
  fontFamily: {
    mono: 'JetBrainsMono-Regular',
    monoMedium: 'JetBrainsMono-Medium',
    monoBold: 'JetBrainsMono-Bold',
    sans: 'Inter-Regular',
    sansMedium: 'Inter-Medium',
    sansBold: 'Inter-Bold',
    display: 'JetBrainsMono-Medium',
  },
  fontSize: {
    xs: 11,
    sm: 12,
    md: 14,
    base: 14,
    lg: 16,
    xl: 18,
    '2xl': 20,
    '3xl': 24,
    '4xl': 32,
    caption: 11,
    small: 12,
    body: 14,
    h4: 16,
    h3: 18,
    h2: 20,
    h1: 24,
    display: 32,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
};

type DisputeReason =
  | 'equipment_not_as_described'
  | 'operator_issue'
  | 'late_arrival'
  | 'early_departure'
  | 'damage_dispute'
  | 'billing_dispute'
  | 'safety_violation'
  | 'other';

const DISPUTE_REASONS: { value: DisputeReason; label: string; description: string }[] = [
  { value: 'equipment_not_as_described', label: 'EQUIPMENT NOT AS DESCRIBED', description: 'Specs, condition, or attachments differ from listing' },
  { value: 'operator_issue', label: 'OPERATOR ISSUE', description: 'Operator unqualified, absent, or unprofessional' },
  { value: 'late_arrival', label: 'LATE ARRIVAL / NO SHOW', description: 'Equipment arrived late or not at all' },
  { value: 'early_departure', label: 'EARLY DEPARTURE', description: 'Shift ended before agreed time' },
  { value: 'damage_dispute', label: 'DAMAGE DISPUTE', description: 'Disagreement over pre-existing vs new damage' },
  { value: 'billing_dispute', label: 'BILLING DISPUTE', description: 'Incorrect hours, rates, or additional charges' },
  { value: 'safety_violation', label: 'SAFETY VIOLATION', description: 'Equipment unsafe or operator violated protocols' },
  { value: 'other', label: 'OTHER', description: 'Other reason not listed above' },
];

const EVIDENCE_TYPES = [
  { value: 'photo', label: 'PHOTO / VIDEO', icon: 'image-outline' },
  { value: 'document', label: 'DOCUMENT', icon: 'document-outline' },
  { value: 'gps_log', label: 'GPS LOG', icon: 'locate-outline' },
  { value: 'witness', label: 'WITNESS STATEMENT', icon: 'people-outline' },
];

export default function NewDisputeScreen() {
  const router = useRouter();
  const searchParams = useLocalSearchParams();
  const { spacing } = useTheme();
  const { getBookingById } = useBookingStore();
  const { user } = useAuthStore();
  const { showToast } = useToast();

  const bookingId = searchParams.bookingId as string;
  const booking = getBookingById(bookingId);

  const [reason, setReason] = React.useState<DisputeReason>('equipment_not_as_described');
  const [description, setDescription] = React.useState('');
  const [evidence, setEvidence] = React.useState<string[]>([]);
  const [claimAmount, setClaimAmount] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  if (!booking) {
    return (
      <View style={styles.container}>
        <Text variant="h2" weight="bold" color="foreground" style={styles.centered}>
          BOOKING NOT FOUND
        </Text>
      </View>
    );
  }

  const isCustomer = user?.id === booking.customerId;
  const isOwner = user?.id === booking.ownerId;
  const canRaiseDispute = booking.status === 'completed' && (isCustomer || isOwner);

  const handleSubmit = async () => {
    if (!description.trim()) {
      showToast('Please describe the issue', 'error');
      return;
    }
    if (!canRaiseDispute) {
      showToast('Disputes can only be raised for completed bookings', 'error');
      return;
    }

    setLoading(true);
    try {
      // In real app: await disputesApi.create({ bookingId, reason, description, evidence, claimAmount });
      showToast('Dispute filed successfully. Admin will review within 24-48 hours.', 'success');
      router.replace(`/jobs/${booking.id}`);
    } catch (error) {
      showToast('Failed to file dispute', 'error');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
      keyboardVerticalOffset={0}
    >
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="h2" weight="bold" color="foreground">
            RAISE DISPUTE
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            Booking: {booking.id}
          </Text>
        </View>

        {/* Booking Summary */}
        <Card variant="outlined" style={styles.bookingCard}>
          <View style={styles.bookingRow}>
            <View style={styles.bookingIcon}>
              <Icon name="construct-outline" size={24} color={THEME_COLORS.caution} />
            </View>
            <View style={styles.bookingInfo}>
              <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                {booking.id} — {booking.vehicleId}
              </Text>
              <Text variant="caption" color="muted">
                {formatCurrency(booking.totalAmount)} • {booking.durationHours}h • {booking.status.toUpperCase()}
              </Text>
            </View>
          </View>
        </Card>

        {/* Warning */}
        <Card variant="filled" style={styles.warningCard}>
          <View style={styles.warningRow}>
            <Icon name="alert-circle-outline" size={20} color={THEME_COLORS.warning} />
            <View style={styles.warningText}>
              <Text variant="mono" weight="semibold" color="warning" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                BEFORE FILING
              </Text>
              <Text variant="caption" color="muted">
                Try resolving directly with the other party via chat. Disputes escalate to admin review and may take 24-48 hours.
              </Text>
            </View>
          </View>
        </Card>

        {/* Reason Selection */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            DISPUTE REASON
          </Text>
          <View style={styles.reasonGrid}>
            {DISPUTE_REASONS.map((r) => (
              <Pressable
                key={r.value}
                onPress={() => setReason(r.value)}
                style={[
                  styles.reasonCard,
                  reason === r.value && styles.reasonCardSelected,
                ]}
                android_ripple={{ color: THEME_COLORS.mutedForeground }}
              >
                <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono, fontSize: 11, color: reason === r.value ? THEME_COLORS.primaryForeground : THEME_COLORS.foreground }}>
                  {r.label}
                </Text>
                <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono, fontSize: 9, marginTop: 4, color: reason === r.value ? THEME_COLORS.caution : THEME_COLORS.muted }}>
                  {r.description}
                </Text>
                {reason === r.value && (
                  <View style={styles.reasonCheck}>
                    <Icon name="checkmark" size={20} color={THEME_COLORS.caution} />
                  </View>
                )}
              </Pressable>
            ))}
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            DESCRIPTION <Text color="destructive">*</Text>
          </Text>
          <TextInput
            style={styles.textArea}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe what happened in detail. Include dates, times, and specific issues..."
            multiline={true}
            numberOfLines={5}
          />
          <Text variant="caption" color="muted" style={styles.charCount}>
            {description.length}/2000
          </Text>
        </View>

        {/* Evidence */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="caption" color="muted" style={styles.sectionTitle}>
              EVIDENCE
            </Text>
            <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
              {evidence.length}/10
            </Text>
          </View>
          <View style={styles.evidenceGrid}>
            {evidence.map((uri, i) => (
              <View key={i} style={styles.evidenceItem}>
                <View style={styles.evidenceThumb}>
                  <Icon name="image-outline" size={32} color={THEME_COLORS.muted} />
                </View>
                <Button variant="ghost" size="xs" onPress={() => setEvidence(evidence.filter((_, idx) => idx !== i))} style={styles.evidenceRemove}>
                  <Icon name="close-outline" size={16} color={THEME_COLORS.destructive} />
                </Button>
              </View>
            ))}
            {evidence.length < 10 && (
              <Pressable onPress={() => {}} style={styles.addEvidenceButton}>
                <Icon name="add-outline" size={28} color={THEME_COLORS.caution} />
                <Text variant="caption" color="primary" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono, marginTop: 4 }}>
                  ADD EVIDENCE
                </Text>
              </Pressable>
            )}
          </View>
          <Text variant="caption" color="muted" style={styles.evidenceHint}>
            Photos, documents, GPS logs, or witness statements. Max 10 files.
          </Text>
        </View>

        {/* Claim Amount */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            CLAIM AMOUNT (OPTIONAL)
          </Text>
          <Input
            label="AMOUNT (₹)"
            placeholder="0"
            value={claimAmount}
            onChangeText={setClaimAmount}
            keyboardType="numeric"
            leftIcon={<Icon name="cash-outline" size={20} color={THEME_COLORS.muted} />}
            style={styles.claimInput}
          />
          <Text variant="caption" color="muted">
            Booking total: {formatCurrency(booking.totalAmount)} • Owner payout: {formatCurrency(booking.ownerPayout)}
          </Text>
        </View>

        {/* Evidence Types Guide */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            ACCEPTED EVIDENCE TYPES
          </Text>
          <View style={styles.evidenceTypesGrid}>
            {EVIDENCE_TYPES.map((t) => (
              <Card key={t.value} variant="outlined" style={styles.evidenceTypeCard}>
                <Icon name={t.icon} size={22} color={THEME_COLORS.caution} style={styles.evidenceTypeIcon} />
                <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                  {t.label}
                </Text>
              </Card>
            ))}
          </View>
        </View>

        {/* Submit */}
        <View style={styles.submitSection}>
          <Button variant="destructive" size="lg" fullWidth loading={loading} onPress={handleSubmit} disabled={!canRaiseDispute || !description.trim()}>
            <Icon name="alert-outline" size={20} color={THEME_COLORS.destructiveForeground} style={{ marginRight: 8 }} />
            FILE DISPUTE
          </Button>
          <Text variant="caption" color="muted" style={styles.submitNote} textAlign="center">
            By submitting, you agree to binding admin resolution. False claims may result in account suspension.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    gap: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    gap: 4,
    marginTop: 8,
  },
  headerSubtitle: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
  },
  bookingCard: {
    marginTop: 4,
  },
  bookingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bookingIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookingInfo: {
    flex: 1,
    gap: 2,
  },
  warningCard: {
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    borderColor: 'rgba(255, 193, 7, 0.3)',
  },
  warningRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  warningText: {
    flex: 1,
    gap: 4,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    letterSpacing: 1,
    marginLeft: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reasonGrid: {
    gap: 8,
  },
  reasonCard: {
    padding: 14,
    backgroundColor: '#121212',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    gap: 6,
  },
  reasonCardSelected: {
    borderColor: THEME_COLORS.caution,
    borderWidth: 2,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
  },
  reasonCheck: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  textArea: {
    height: 100,
    backgroundColor: '#121212',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    padding: 14,
    color: THEME_COLORS.foreground,
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    fontSize: THEME_TYPOGRAPHY.fontSize.md,
    textAlignVertical: 'top',
  },
  charCount: {
    textAlign: 'right',
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    marginTop: 4,
  },
  evidenceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  evidenceItem: {
    position: 'relative',
    width: 80,
    height: 80,
  },
  evidenceThumb: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    backgroundColor: '#121212',
    borderWidth: 1,
    borderColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  evidenceRemove: {
    position: 'absolute',
    top: -8,
    right: -8,
    zIndex: 10,
  },
  addEvidenceButton: {
    width: 80,
    height: 80,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: THEME_COLORS.caution,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  evidenceHint: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    fontSize: 10,
    marginTop: 4,
  },
  claimInput: {
    marginTop: 4,
  },
  evidenceTypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  evidenceTypeCard: {
    flex: 1,
    minWidth: '45%',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  evidenceTypeIcon: {
    flexShrink: 0,
  },
  submitSection: {
    gap: 12,
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
  },
  submitNote: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    fontSize: 10,
    lineHeight: 16,
  },
});

// Import colors
