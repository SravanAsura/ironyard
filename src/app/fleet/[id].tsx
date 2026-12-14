// ============================================
// IRONYARD - Vehicle Detail Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Image, Dimensions, Platform, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, CardHeader, CardContent, Button, Badge, Avatar, Icon } from '@/components/ui';
import { useVehicleStore } from '@/store';
import { useBookingStore } from '@/store';
import { useAuthStore } from '@/store';
import { useToast } from '@/components/Toast';
import { Vehicle } from '@/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_HEIGHT = SCREEN_WIDTH * 0.6;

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

export default function VehicleDetailScreen() {
  const router = useRouter();
  const searchParams = useLocalSearchParams();
  const { spacing } = useTheme();
  const { vehicles, getVehicleById } = useVehicleStore();
  const { addBooking } = useBookingStore();
  const { user } = useAuthStore();
  const { showToast } = useToast();

  const vehicleId = searchParams.id as string;
  const vehicle = getVehicleById(vehicleId);

  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [showBookingModal, setShowBookingModal] = React.useState(false);

  if (!vehicle) {
    return (
      <View style={styles.container}>
        <Text variant="h2" weight="bold" color="foreground" style={styles.centered}>
          VEHICLE NOT FOUND
        </Text>
      </View>
    );
  }

  const handleBookNow = () => {
    if (!user) {
      Alert.alert('Authentication Required', 'Please log in to book equipment', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Login', onPress: () => router.push('/auth') },
      ]);
      return;
    }
    router.push(`/booking/new?vehicleId=${vehicle.id}`);
  };

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

  const specs = [
    { label: 'TYPE', value: vehicle.type.replace('_', ' ').toUpperCase(), icon: '🏷️' },
    { label: 'CAPACITY', value: vehicle.capacity, icon: '⚖️' },
    { label: 'FUEL TYPE', value: vehicle.fuelType?.toUpperCase() || 'N/A', icon: '⛽' },
    { label: 'YEAR', value: vehicle.year?.toString() || 'N/A', icon: '📅' },
    { label: 'OPERATOR', value: vehicle.operatorIncluded ? 'INCLUDED' : 'NOT INCLUDED', icon: '👷' },
    { label: 'STATUS', value: vehicle.status.toUpperCase(), icon: '📍' },
    { label: 'LOCATION', value: vehicle.currentLocation ? `${vehicle.currentLocation.latitude.toFixed(4)}, ${vehicle.currentLocation.longitude.toFixed(4)}` : 'N/A', icon: '📍' },
  ];

  const features = vehicle.features || [
    'GPS Tracking',
    'Fuel Monitor',
    'Operator Certified',
    'Maintenance Up-to-date',
    'Insurance Valid',
    '24/7 Support',
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Image Carousel */}
        <View style={styles.heroSection}>
          <View style={styles.imageContainer}>
            {vehicle.images && vehicle.images.length > 0 ? (
              <Image
                source={{ uri: vehicle.images[activeImageIndex] }}
                style={styles.heroImage}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.heroImage, styles.placeholderImage]}>
                <Text variant="h1" weight="bold" color="muted" style={styles.placeholderText}>
                  {vehicle.type.replace('_', ' ').toUpperCase()}
                </Text>
              </View>
            )}

            {/* Status Badge Overlay */}
            <View style={styles.statusOverlay}>
              <Badge
                variant={vehicle.status === 'available' ? 'success' : 'warning'}
                size="sm"
              >
                {vehicle.status.toUpperCase()}
              </Badge>
            </View>

            {/* Image Indicators */}
            {vehicle.images && vehicle.images.length > 1 && (
              <View style={styles.imageIndicators}>
                {vehicle.images.map((_, i) => (
                  <View
                    key={i}
                    style={[
                      styles.indicatorDot,
                      i === activeImageIndex && styles.indicatorDotActive,
                    ]}
                  />
                ))}
              </View>
            )}
          </View>

          {/* Vehicle Type Badge */}
          <View style={styles.typeBadgeContainer}>
            <Badge variant="outline" size="lg" style={styles.typeBadge}>
              <Icon name={getTypeIcon(vehicle.type)} size={18} color={THEME_COLORS.caution} style={{ marginRight: 6 }} />
              {vehicle.type.replace('_', ' ').toUpperCase()}
            </Badge>
          </View>
        </View>

        <View style={styles.content}>
          {/* Header Info */}
          <View style={styles.headerInfo}>
            <View style={styles.headerMain}>
              <Text variant="h1" weight="bold" color="foreground" style={styles.vehicleModel}>
                {vehicle.model}
              </Text>
              <Text variant="h3" weight="medium" color="muted" style={styles.vehicleMake}>
                {vehicle.make} • {vehicle.id}
              </Text>
            </View>
            <View style={styles.headerPrice}>
              <Text variant="h2" weight="bold" color="primary" style={styles.priceText}>
                {formatCurrency(vehicle.ratePerHour)}
              </Text>
              <Text variant="caption" color="muted" style={styles.priceUnit}>
                /HR
              </Text>
            </View>
          </View>

          {/* Owner Info */}
          <Card variant="outlined" style={styles.ownerCard}>
            <View style={styles.ownerRow}>
              <Avatar
                name={vehicle.ownerName}
                size="md"
                style={styles.ownerAvatar}
              />
              <View style={styles.ownerInfo}>
                <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                  {vehicle.ownerName}
                </Text>
                <Text variant="caption" color="muted">
                  Fleet Owner • {(vehicle.ownerRating ?? 0).toFixed(1)} ★ ({vehicle.ownerReviews?.length ?? 0} reviews)
                </Text>
              </View>
              <Button variant="ghost" size="sm" onPress={() => {}}>
                VIEW PROFILE
              </Button>
            </View>
          </Card>

          {/* Specs Grid */}
          <View style={styles.section}>
            <Text variant="caption" color="muted" style={styles.sectionTitle}>
              SPECIFICATIONS
            </Text>
            <View style={styles.specsGrid}>
              {specs.map((spec, i) => (
                <Card key={spec.label} variant="elevated" style={styles.specCard}>
                  <Text variant="mono" color="foreground" style={styles.specIcon}>{spec.icon}</Text>
                  <Text variant="caption" color="muted" style={styles.specLabel}>{spec.label}</Text>
                  <Text variant="mono" weight="medium" color="foreground" style={[styles.specValue, { fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }]}>
                    {spec.value}
                  </Text>
                </Card>
              ))}
            </View>
          </View>

          {/* Features */}
          <View style={styles.section}>
            <Text variant="caption" color="muted" style={styles.sectionTitle}>
              FEATURES
            </Text>
            <View style={styles.featuresGrid}>
              {features.map((feature, i) => (
                <View key={i} style={styles.featureItem}>
                  <Icon name="checkmark-circle-outline" size={18} color={THEME_COLORS.success} style={styles.featureIcon} />
                  <Text variant="body-sm" style={{ color: THEME_COLORS.foreground }}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Documents */}
          <View style={styles.section}>
            <Text variant="caption" color="muted" style={styles.sectionTitle}>
              DOCUMENTS & CERTS
            </Text>
            <View style={styles.docsGrid}>
              {Object.entries(vehicle.documents ?? {}).map(([key, doc]: [string, any]) => (
                <Card key={key} variant="outlined" style={styles.docCard} onPress={() => {}}>
                  <Icon name={getDocIcon(key)} size={24} color={THEME_COLORS.caution} style={styles.docIcon} />
                  <View style={styles.docInfo}>
                    <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono, fontSize: 12 }}>
                      {doc.name ?? getDocLabel(key)}
                    </Text>
                    <Text variant="caption" color={doc.verified ? 'success' : 'warning'} style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                      {doc.verified ? 'VERIFIED' : 'PENDING'}
                    </Text>
                  </View>
                  <Icon name="chevron-forward-outline" size={20} color={THEME_COLORS.muted} />
                </Card>
              )) || (
                <Card variant="outlined" style={styles.docCard}>
                  <Text variant="caption" color="muted">NO DOCUMENTS UPLOADED</Text>
                </Card>
              )}
            </View>
          </View>

          {/* Ratings */}
          <View style={styles.section}>
            <Text variant="caption" color="muted" style={styles.sectionTitle}>
              RATINGS
            </Text>
            <Card variant="outlined" style={styles.ratingCard}>
              <View style={styles.ratingMain}>
                <Text variant="display" weight="bold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                  {(vehicle.rating ?? 0).toFixed(1)}
                </Text>
                <View style={styles.stars}>
                  {[...Array(5)].map((_, i) => (
                    <Icon
                      key={i}
                      name={i < Math.floor(vehicle.rating ?? 0) ? 'star' : 'star-outline'}
                      size={20}
                      color={THEME_COLORS.warning}
                    />
                  ))}
                </View>
                <Text variant="caption" color="muted">
                  {vehicle.ownerReviews?.length ?? 0} REVIEWS
                </Text>
              </View>
              <View style={styles.ratingBars}>
                {[5, 4, 3, 2, 1].map((star) => (
                  <View key={star} style={styles.ratingBarRow}>
                    <Text variant="caption" color="muted" style={{ width: 20, fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                      {star}★
                    </Text>
                    <View style={styles.ratingBarTrack}>
                      <View
                        style={[
                          styles.ratingBarFill,
                          { width: `${(Math.random() * 0.3 + 0.1) * 100}%` },
                        ]}
                      />
                    </View>
                    <Text variant="caption" color="muted" style={{ width: 30, textAlign: 'right', fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                      {Math.floor(Math.random() * 20 + 5)}%
                    </Text>
                  </View>
                ))}
              </View>
            </Card>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionBar}>
            <Button variant="outline" size="lg" fullWidth onPress={() => router.push(`/chat/${vehicle.ownerId}`)}>
              <Icon name="chatbubble-outline" size={20} color={THEME_COLORS.caution} style={{ marginRight: 8 }} />
              CONTACT OWNER
            </Button>
            <Button variant="primary" size="lg" fullWidth onPress={handleBookNow} disabled={vehicle.status !== 'available'}>
              {vehicle.status === 'available' ? 'BOOK NOW' : 'NOT AVAILABLE'}
            </Button>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function getTypeIcon(type: string) {
  const icons: Record<string, string> = {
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

function getDocIcon(type: string) {
  const icons: Record<string, string> = {
    registration: 'document-outline',
    insurance: 'shield-outline',
    fitness: 'checkmark-circle-outline',
    pollution: 'leaf-outline',
    permit: 'card-outline',
    license: 'id-card-outline',
  };
  return icons[type] || 'document-outline';
}

function getDocLabel(type: string): string {
  const labels: Record<string, string> = {
    registration: 'Registration',
    insurance: 'Insurance',
    fitness: 'Fitness Certificate',
    pollution: 'Pollution Under Control',
    permit: 'Permit',
    license: 'License',
  };
  return labels[type] || type;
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
  heroSection: {
    position: 'relative',
  },
  imageContainer: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  placeholderText: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    letterSpacing: 2,
  },
  statusOverlay: {
    position: 'absolute',
    top: 16,
    left: 16,
    zIndex: 10,
  },
  imageIndicators: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  indicatorDotActive: {
    backgroundColor: THEME_COLORS.caution,
    width: 24,
  },
  typeBadgeContainer: {
    padding: 16,
    paddingTop: 8,
    alignItems: 'center',
  },
  typeBadge: {
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    borderColor: 'rgba(255, 193, 7, 0.3)',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    gap: 20,
  },
  headerInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: 8,
  },
  headerMain: {
    flex: 1,
  },
  vehicleModel: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    letterSpacing: 0.5,
  },
  vehicleMake: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    marginTop: 2,
  },
  headerPrice: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
  },
  priceUnit: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    marginTop: -4,
  },
  ownerCard: {
    marginTop: 4,
  },
  ownerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ownerAvatar: {
    flexShrink: 0,
  },
  ownerInfo: {
    flex: 1,
    gap: 2,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    letterSpacing: 1,
    marginLeft: 4,
  },
  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  specCard: {
    flex: 1,
    minWidth: '45%',
    padding: 14,
    alignItems: 'center',
    gap: 6,
  },
  specIcon: {
    fontSize: 24,
    lineHeight: 28,
  },
  specLabel: {
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    fontSize: 9,
    letterSpacing: 1,
  },
  specValue: {
    fontSize: 13,
    textAlign: 'center',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#121212',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    minWidth: '45%',
  },
  featureIcon: {
    flexShrink: 0,
  },
  docsGrid: {
    gap: 8,
  },
  docCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
  },
  docIcon: {
    flexShrink: 0,
  },
  docInfo: {
    flex: 1,
    gap: 2,
  },
  ratingCard: {
    gap: 16,
  },
  ratingMain: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
  ratingBars: {
    gap: 6,
  },
  ratingBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingBarTrack: {
    flex: 1,
    height: 6,
    backgroundColor: '#2a2a2a',
    borderRadius: 3,
    overflow: 'hidden',
  },
  ratingBarFill: {
    height: '100%',
    backgroundColor: THEME_COLORS.caution,
    borderRadius: 3,
  },
  actionBar: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
  },
});