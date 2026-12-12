// ============================================
// IRONYARD - New Booking Flow
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Pressable, TextInput, Platform, KeyboardAvoidingView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, CardHeader, CardContent, Button, Badge, Select, Input } from '@/components/ui';
import { VehicleCard } from '@/components/VehicleCard';
import { SiteCard } from '@/components/SiteCard';
import { useVehicleStore } from '@/store';
import { useSiteStore } from '@/store';
import { useBookingStore } from '@/store';
import { useAuthStore } from '@/store';
import { useToast } from '@/components/Toast';
import { Vehicle, Site, BookingStatus } from '@/types';

// Theme constants for StyleSheet
const THEME_COLORS = {
  background: '#0a0a0a',
  surface: '#14181c',
  surfaceElevated: '#1a1f26',
  border: '#2a2a2a',
  backgroundCard: '#1a1f24',
  foreground: '#ffffff',
  muted: '#8a867d',
  mutedForeground: '#a0a0a0',
  caution: '#FFB800',
  cautionSoft: '#3d3400',
  textInverse: '#0a0a0a',
  danger: '#e74c3c',
  dangerSoft: '#3d1a1a',
  success: '#2ecc71',
  successSoft: '#003d2a',
  successForeground: '#ffffff',
  info: '#3498db',
  infoSoft: '#001a3d',
  infoForeground: '#ffffff',
  primary: '#FFB800',
  primaryForeground: '#ffffff',
  destructive: '#e74c3c',
  destructiveForeground: '#ffffff',
  warning: '#FFB800',
  warningForeground: '#ffffff',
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

type BookingStep = 'vehicle' | 'site' | 'schedule' | 'confirm';

const STEPS: { key: BookingStep; label: string; icon: string }[] = [
  { key: 'vehicle', label: 'EQUIPMENT', icon: '🚜' },
  { key: 'site', label: 'SITE', icon: '🏗️' },
  { key: 'schedule', label: 'SCHEDULE', icon: '📅' },
  { key: 'confirm', label: 'CONFIRM', icon: '✅' },
];

const SHIFT_OPTIONS = [
  { value: '8', label: '8 HOURS (DAY SHIFT)', hours: 8 },
  { value: '12', label: '12 HOURS (EXTENDED)', hours: 12 },
  { value: '24', label: '24 HOURS (ROUND CLOCK)', hours: 24 },
];

export default function NewBookingScreen() {
  const router = useRouter();
  const searchParams = useLocalSearchParams();
  const { spacing } = useTheme();
  const { vehicles, getAvailableVehicles, getVehicleById } = useVehicleStore();
  const { sites, getActiveSites, getSiteById } = useSiteStore();
  const { addBooking } = useBookingStore();
  const { user } = useAuthStore();
  const { showToast } = useToast();

  const preSelectedVehicleId = searchParams.vehicleId as string;
  const preSelectedSiteId = searchParams.siteId as string;

  const [step, setStep] = React.useState<BookingStep>('vehicle');
  const [selectedVehicle, setSelectedVehicle] = React.useState<Vehicle | null>(null);
  const [selectedSite, setSelectedSite] = React.useState<Site | null>(null);
  const [shiftHours, setShiftHours] = React.useState(8);
  const [startDate, setStartDate] = React.useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = React.useState('08:00');
  const [operatorIncluded, setOperatorIncluded] = React.useState(true);
  const [notes, setNotes] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const availableVehicles = getAvailableVehicles();
  const activeSites = getActiveSites();

  // Pre-select if coming from vehicle/site detail
  React.useEffect(() => {
    if (preSelectedVehicleId && !selectedVehicle) {
      const v = getVehicleById(preSelectedVehicleId);
      if (v) setSelectedVehicle(v);
    }
  }, [preSelectedVehicleId]);

  React.useEffect(() => {
    if (preSelectedSiteId && !selectedSite) {
      const s = getSiteById(preSelectedSiteId);
      if (s) setSelectedSite(s);
    }
  }, [preSelectedSiteId]);

  const currentStepIndex = STEPS.findIndex((s) => s.key === step);
  const canGoNext = () => {
    switch (step) {
      case 'vehicle':
        return !!selectedVehicle;
      case 'site':
        return !!selectedSite;
      case 'schedule':
        return !!startDate && !!startTime;
      case 'confirm':
        return true;
    }
  };

  const handleNext = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setStep(STEPS[currentStepIndex + 1].key);
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setStep(STEPS[currentStepIndex - 1].key);
    }
  };

  const handleConfirm = async () => {
    if (!selectedVehicle || !selectedSite || !user) return;

    setLoading(true);
    try {
      const startDateTime = new Date(`${startDate}T${startTime}:00`);
      const endDateTime = new Date(startDateTime.getTime() + shiftHours * 60 * 60 * 1000);

      const booking = {
        id: `BKG-${Date.now().toString().slice(-6)}`,
        vehicleId: selectedVehicle.id,
        siteId: selectedSite.id,
        customerId: user.id,
        ownerId: selectedVehicle.ownerId,
        status: 'pending' as BookingStatus,
        startTime: startDateTime.toISOString(),
        endTime: endDateTime.toISOString(),
        durationHours: shiftHours,
        ratePerHour: selectedVehicle.ratePerHour,
        totalAmount: selectedVehicle.ratePerHour * shiftHours,
        platformFee: Math.round(selectedVehicle.ratePerHour * shiftHours * 0.1),
        ownerPayout: Math.round(selectedVehicle.ratePerHour * shiftHours * 0.9),
        operatorIncluded,
        notes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      addBooking(booking);
      showToast('Booking request sent!', 'success');
      router.replace(`/jobs/${booking.id}`);
    } catch (error) {
      showToast('Failed to create booking', 'error');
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
        {/* Progress Header */}
        <View style={styles.progressHeader}>
          <View style={styles.progressBar}>
            {STEPS.map((s, i) => (
              <View key={s.key} style={styles.progressStep}>
                <View
                  style={[
                    styles.progressDot,
                    i < currentStepIndex ? styles.progressDotCompleted : i === currentStepIndex ? styles.progressDotActive : {},
                  ]}
                />
                {i < STEPS.length - 1 && (
                  <View
                    style={[
                      styles.progressLine,
                      i < currentStepIndex ? styles.progressLineCompleted : {},
                    ]}
                  />
                )}
              </View>
            ))}
          </View>
          <View style={styles.progressLabels}>
            {STEPS.map((s, i) => (
              <Text
                key={s.key}
                variant="caption"
                weight={i <= currentStepIndex ? 'medium' : 'regular'}
                color={i < currentStepIndex ? 'success' : i === currentStepIndex ? 'primary' : 'muted'}
                style={{
                  fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
                  fontSize: 9,
                  textAlign: 'center',
                }}
              >
                {s.label}
              </Text>
            ))}
          </View>
        </View>

        {/* Current Step Title */}
        <View style={styles.stepHeader}>
          <Text variant="h2" weight="bold" color="foreground">
            {STEPS[currentStepIndex].label}
          </Text>
          <Text variant="caption" color="muted" style={styles.stepSubtitle}>
            STEP {currentStepIndex + 1} OF {STEPS.length}
          </Text>
        </View>

        {/* Step Content */}
        {step === 'vehicle' && (
          <VehicleSelectionStep
            vehicles={availableVehicles}
            selectedVehicle={selectedVehicle}
            onSelect={setSelectedVehicle}
          />
        )}

        {step === 'site' && (
          <SiteSelectionStep
            sites={activeSites}
            selectedSite={selectedSite}
            onSelect={setSelectedSite}
          />
        )}

        {step === 'schedule' && (
          <ScheduleStep
            shiftHours={shiftHours}
            onShiftChange={setShiftHours}
            startDate={startDate}
            onDateChange={setStartDate}
            startTime={startTime}
            onTimeChange={setStartTime}
            operatorIncluded={operatorIncluded}
            onOperatorToggle={setOperatorIncluded}
            notes={notes}
            onNotesChange={setNotes}
            vehicle={selectedVehicle}
          />
        )}

        {step === 'confirm' && (
          <ConfirmStep
            vehicle={selectedVehicle}
            site={selectedSite}
            shiftHours={shiftHours}
            startDate={startDate}
            startTime={startTime}
            operatorIncluded={operatorIncluded}
            notes={notes}
            formatCurrency={formatCurrency}
          />
        )}

        {/* Navigation */}
        <View style={styles.navBar}>
          {currentStepIndex > 0 && (
            <Button variant="outline" size="md" onPress={handleBack}>
              BACK
            </Button>
          )}
          {currentStepIndex === STEPS.length - 1 ? (
            <Button variant="primary" size="lg" fullWidth loading={loading} onPress={handleConfirm}>
              CONFIRM BOOKING
            </Button>
          ) : (
            <Button variant="primary" size="lg" fullWidth disabled={!canGoNext()} onPress={handleNext}>
              NEXT
            </Button>
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text variant="caption" color="muted" style={styles.footerText}>
            ESCROW PROTECTED • OPERATOR INCLUDED • GPS TRACKED
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ============================================
// Step Components
// ============================================

const VehicleSelectionStep = ({
  vehicles,
  selectedVehicle,
  onSelect,
}: {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  onSelect: (v: Vehicle) => void;
}) => {
  const { spacing } = useTheme();

  return (
    <View style={styles.stepContent}>
      <Text variant="caption" color="muted" style={styles.stepLabel}>
        SELECT EQUIPMENT ({vehicles.length} AVAILABLE)
      </Text>
      <View style={styles.vehicleGrid}>
        {vehicles.map((vehicle) => (
          <VehicleCard
            key={vehicle.id}
            vehicle={vehicle}
            compact={true}
            onPress={() => onSelect(vehicle)}
            style={[
              styles.vehicleOption,
              selectedVehicle?.id === vehicle.id && styles.vehicleOptionSelected,
            ]}
          />
        ))}
      </View>
      {selectedVehicle && (
        <View style={styles.selectionSummary}>
          <Text variant="caption" color="muted">SELECTED</Text>
          <Text variant="mono" weight="semibold" color="primary" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
            {selectedVehicle.id} — {selectedVehicle.model} @ {formatCurrency(selectedVehicle.ratePerHour)}/hr
          </Text>
        </View>
      )}
    </View>
  );
};

const SiteSelectionStep = ({
  sites,
  selectedSite,
  onSelect,
}: {
  sites: Site[];
  selectedSite: Site | null;
  onSelect: (s: Site) => void;
}) => {
  const { spacing } = useTheme();

  return (
    <View style={styles.stepContent}>
      <Text variant="caption" color="muted" style={styles.stepLabel}>
        SELECT WORK SITE ({sites.length} ACTIVE)
      </Text>
      <View style={styles.siteList}>
        {sites.map((site) => (
          <SiteCard
            key={site.id}
            site={site}
            compact={true}
            onPress={() => onSelect(site)}
            style={[
              styles.siteOption,
              selectedSite?.id === site.id && styles.siteOptionSelected,
            ]}
          />
        ))}
      </View>
      {selectedSite && (
        <View style={styles.selectionSummary}>
          <Text variant="caption" color="muted">SELECTED</Text>
          <Text variant="mono" weight="semibold" color="primary" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
            {selectedSite.name}
          </Text>
        </View>
      )}
    </View>
  );
};

const ScheduleStep = ({
  shiftHours,
  onShiftChange,
  startDate,
  onDateChange,
  startTime,
  onTimeChange,
  operatorIncluded,
  onOperatorToggle,
  notes,
  onNotesChange,
  vehicle,
}: any) => {
  const { spacing } = useTheme();

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <View style={styles.stepContent}>
      {/* Shift Duration */}
      <View style={styles.fieldGroup}>
        <Text variant="caption" color="muted" style={styles.fieldLabel}>
          SHIFT DURATION
        </Text>
        <View style={styles.shiftOptions}>
          {SHIFT_OPTIONS.map((opt) => (
            <Pressable
              key={opt.value}
              onPress={() => onShiftChange(opt.hours)}
              style={[
                styles.shiftOption,
                shiftHours === opt.hours && styles.shiftOptionSelected,
              ]}
              android_ripple={{ color: THEME_COLORS.mutedForeground }}
            >
              <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono, color: shiftHours === opt.hours ? THEME_COLORS.textInverse : THEME_COLORS.foreground }}>
                {opt.label}
              </Text>
              <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono, color: shiftHours === opt.hours ? THEME_COLORS.caution : THEME_COLORS.muted }}>
                {opt.hours}H
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Date & Time */}
      <View style={styles.fieldGroup}>
        <View style={styles.fieldRow}>
          <View style={styles.fieldWrapper}>
            <Text variant="caption" color="muted" style={styles.fieldLabel}>
              START DATE
            </Text>
            <Pressable onPress={() => {}} style={styles.dateButton}>
              <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                {formatDate(startDate)}
              </Text>
            </Pressable>
          </View>
          <View style={styles.fieldWrapper}>
            <Text variant="caption" color="muted" style={styles.fieldLabel}>
              START TIME
            </Text>
            <Pressable onPress={() => {}} style={styles.dateButton}>
              <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                {startTime}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Operator */}
      <View style={styles.fieldGroup}>
        <Pressable onPress={() => onOperatorToggle(!operatorIncluded)} style={styles.toggleRow} android_ripple={{ color: THEME_COLORS.mutedForeground }}>
          <View style={styles.toggleInfo}>
            <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
              OPERATOR INCLUDED
            </Text>
            <Text variant="caption" color="muted">Certified operator with equipment</Text>
          </View>
          <View
            style={[
              styles.toggleSwitch,
              operatorIncluded && styles.toggleSwitchOn,
            ]}
          />
        </Pressable>
      </View>

      {/* Notes */}
      <View style={styles.fieldGroup}>
        <Text variant="caption" color="muted" style={styles.fieldLabel}>
          NOTES (OPTIONAL)
        </Text>
        <TextInput
          style={styles.notesInput}
          value={notes}
          onChangeText={onNotesChange}
          placeholder="Special requirements, access instructions, etc."
          multiline={true}
          numberOfLines={3}
        />
      </View>

      {/* Summary */}
      {vehicle && (
        <View style={styles.summaryCard}>
          <Text variant="caption" color="muted" style={styles.summaryLabel}>
            ESTIMATED TOTAL
          </Text>
          <Text variant="h3" weight="bold" color="primary" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
            {formatCurrency(vehicle.ratePerHour * shiftHours)}
          </Text>
          <Text variant="caption" color="muted">
            {shiftHours}h × {formatCurrency(vehicle.ratePerHour)}/hr + 10% platform fee
          </Text>
        </View>
      )}
    </View>
  );
};

const ConfirmStep = ({
  vehicle,
  site,
  shiftHours,
  startDate,
  startTime,
  operatorIncluded,
  notes,
  formatCurrency,
}: any) => {
  const { spacing } = useTheme();

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
  };

  const endTime = new Date(`${startDate}T${startTime}:00`);
  endTime.setHours(endTime.getHours() + shiftHours);
  const endTimeStr = endTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

  return (
    <View style={styles.stepContent}>
      <View style={styles.confirmSection}>
        <Text variant="caption" color="muted" style={styles.confirmSectionTitle}>
          EQUIPMENT
        </Text>
        <View style={styles.confirmRow}>
          <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
            {vehicle?.id} — {vehicle?.model}
          </Text>
          <Text variant="mono" weight="semibold" color="primary" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
            {formatCurrency(vehicle?.ratePerHour || 0)}/hr
          </Text>
        </View>
      </View>

      <View style={styles.confirmSection}>
        <Text variant="caption" color="muted" style={styles.confirmSectionTitle}>
          SITE
        </Text>
        <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
          {site?.name}
        </Text>
        <Text variant="caption" color="muted">{site?.address}</Text>
      </View>

      <View style={styles.confirmSection}>
        <Text variant="caption" color="muted" style={styles.confirmSectionTitle}>
          SCHEDULE
        </Text>
        <View style={styles.confirmRow}>
          <View>
            <Text variant="caption" color="muted">START</Text>
            <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
              {formatDate(startDate)} • {startTime}
            </Text>
          </View>
          <View>
            <Text variant="caption" color="muted">END</Text>
            <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
              {formatDate(endTimeStr)} • {endTimeStr}
            </Text>
          </View>
        </View>
        <View style={styles.confirmRow}>
          <View>
            <Text variant="caption" color="muted">DURATION</Text>
            <Text variant="mono" weight="semibold" color="primary" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
              {shiftHours} HOURS
            </Text>
          </View>
          <View>
            <Text variant="caption" color="muted">OPERATOR</Text>
            <Text variant="mono" weight="medium" color={operatorIncluded ? 'success' : 'muted'} style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
              {operatorIncluded ? 'INCLUDED' : 'NOT INCLUDED'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.confirmSection}>
        <Text variant="caption" color="muted" style={styles.confirmSectionTitle}>
          PRICING
        </Text>
        <View style={styles.pricingRows}>
          <PricingRow label="BASE RATE" value={`${shiftHours}h × ${formatCurrency(vehicle?.ratePerHour || 0)}/hr`} amount={formatCurrency((vehicle?.ratePerHour || 0) * shiftHours)} />
          <PricingRow label="PLATFORM FEE (10%)" value="" amount={formatCurrency(Math.round((vehicle?.ratePerHour || 0) * shiftHours * 0.1))} />
          <PricingRow label="TOTAL" value="" amount={formatCurrency(Math.round((vehicle?.ratePerHour || 0) * shiftHours * 1.1))} total />
        </View>
      </View>

      {notes && (
        <View style={styles.confirmSection}>
          <Text variant="caption" color="muted" style={styles.confirmSectionTitle}>
            NOTES
          </Text>
          <Text variant="body-sm" color="foreground">{notes}</Text>
        </View>
      )}

      <View style={styles.termsNotice}>
        <Text variant="caption" color="muted">
          By confirming, you agree to the Booking Terms. Payment held in escrow until shift completion.
        </Text>
      </View>
    </View>
  );
};

const PricingRow = ({ label, value, amount, total }: any) => {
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

// Need to import formatCurrency for VehicleSelectionStep
const formatCurrency = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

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
    gap: 16,
  },
  progressHeader: {
    marginTop: 8,
    gap: 8,
  },
  progressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressStep: {
    flex: 1,
    alignItems: 'center',
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2a2a2a',
    borderWidth: 2,
    borderColor: '#333',
  },
  progressDotActive: {
    backgroundColor: THEME_COLORS.primary,
    borderColor: THEME_COLORS.primary,
  },
  progressDotCompleted: {
    backgroundColor: THEME_COLORS.success,
    borderColor: THEME_COLORS.success,
  },
  progressLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#2a2a2a',
    marginHorizontal: 4,
  },
  progressLineCompleted: {
    backgroundColor: THEME_COLORS.success,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  stepHeader: {
    gap: 2,
  },
  stepSubtitle: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    letterSpacing: 1,
  },
  stepContent: {
    gap: 20,
  },
  stepLabel: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    letterSpacing: 1,
    marginBottom: 8,
  },
  vehicleGrid: {
    gap: 10,
  },
  siteList: {
    gap: 8,
  },
  vehicleOption: {
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  vehicleOptionSelected: {
    borderWidth: 2,
    borderColor: THEME_COLORS.primary,
    backgroundColor: 'rgba(255, 193, 7, 0.05)',
  },
  siteOption: {
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  siteOptionSelected: {
    borderWidth: 2,
    borderColor: THEME_COLORS.primary,
    backgroundColor: 'rgba(255, 193, 7, 0.05)',
  },
  selectionSummary: {
    padding: 12,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 193, 7, 0.3)',
  },
  fieldGroup: {
    gap: 8,
  },
  fieldLabel: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    letterSpacing: 1,
  },
  fieldRow: {
    flexDirection: 'row',
    gap: 12,
  },
  fieldWrapper: {
    flex: 1,
    gap: 4,
  },
  dateButton: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#121212',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  shiftOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  shiftOption: {
    flex: 1,
    minWidth: '30%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: '#121212',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    alignItems: 'center',
    gap: 4,
  },
  shiftOptionSelected: {
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    borderColor: THEME_COLORS.primary,
    borderWidth: 2,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#121212',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  toggleInfo: {
    gap: 2,
  },
  toggleSwitch: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleSwitchOn: {
    backgroundColor: THEME_COLORS.primary,
  },
  notesInput: {
    height: 80,
    backgroundColor: '#121212',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    padding: 12,
    color: THEME_COLORS.foreground,
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    fontSize: THEME_TYPOGRAPHY.fontSize.md,
    textAlignVertical: 'top',
  },
  summaryCard: {
    padding: 16,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 193, 7, 0.3)',
    alignItems: 'center',
    gap: 4,
  },
  summaryLabel: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    letterSpacing: 1,
  },
  confirmSection: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#2a2a2a',
  },
  confirmSectionTitle: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    letterSpacing: 1,
    marginBottom: 8,
  },
  confirmRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pricingRows: {
    gap: 8,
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
  termsNotice: {
    padding: 12,
    backgroundColor: '#121212',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  footerText: {
    fontSize: 9,
    letterSpacing: 1,
    textAlign: 'center',
  },
});

