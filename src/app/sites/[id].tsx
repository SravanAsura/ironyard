// ============================================
// IRONYARD - Site Detail Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Dimensions, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Badge, Avatar, Icon } from '@/components/ui';
import { useSiteStore } from '@/store';
import { useVehicleStore } from '@/store';
import { Site } from '@/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_HEIGHT = SCREEN_WIDTH * 0.5;

export default function SiteDetailScreen() {
  const router = useRouter();
  const searchParams = useLocalSearchParams();
  const theme = useTheme();
  const { sites, getSiteById, getVehiclesAtSite } = useSiteStore();
  const { vehicles, getVehicleById } = useVehicleStore();

  const siteId = searchParams.id as string;
  const site = getSiteById(siteId);

  const [activeImageIndex, setActiveImageIndex] = React.useState(0);

  if (!site) {
    return (
      <View style={styles.container}>
        <Text variant="h2" weight="bold" color="foreground" style={styles.centered}>
          SITE NOT FOUND
        </Text>
      </View>
    );
  }

  const vehiclesAtSite = getVehiclesAtSite(siteId);

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

  const getSiteTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      construction: 'CONSTRUCTION SITE',
      mining: 'MINING OPERATION',
      infrastructure: 'INFRASTRUCTURE PROJECT',
      agriculture: 'AGRICULTURAL LAND',
      industrial: 'INDUSTRIAL ZONE',
      roadwork: 'ROAD WORK',
      demolition: 'DEMOLITION SITE',
      other: 'OTHER',
    };
    return labels[type] || type.toUpperCase();
  };

  const getSiteTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      construction: 'construct-outline',
      mining: 'diamond-outline',
      infrastructure: 'build-outline',
      agriculture: 'leaf-outline',
      industrial: 'factory-outline',
      roadwork: 'road-outline',
      demolition: 'hammer-outline',
      other: 'map-outline',
    };
    return icons[type] || 'map-outline';
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroSection}>
          <View style={styles.imageContainer}>
            {site.images && site.images.length > 0 ? (
              <Image
                source={{ uri: site.images[activeImageIndex] }}
                style={styles.heroImage}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.heroImage, styles.placeholderImage]}>
                <Icon name={getSiteTypeIcon(site.type || 'other')} size={64} color={theme.colors.muted} />
                <Text variant="caption" color="muted" style={[styles.placeholderText, { marginTop: 8 }]}>
                  {getSiteTypeLabel(site.type || 'other')}
                </Text>
              </View>
            )}

            {/* Status Badge */}
            <View style={styles.statusOverlay}>
              <Badge
                variant={site.status === 'active' ? 'success' : site.status === 'pending' ? 'warning' : 'danger'}
                size="sm"
              >
                {site.status?.toUpperCase() || 'UNKNOWN'}
              </Badge>
            </View>

            {/* Site Type Badge */}
            <View style={styles.typeOverlay}>
              <Badge variant="outline" size="md" style={styles.typeBadge}>
                <Icon name={getSiteTypeIcon(site.type || 'other')} size={16} color={theme.colors.primary} style={{ marginRight: 6 }} />
                {getSiteTypeLabel(site.type || 'other')}
              </Badge>
            </View>

            {/* Image Indicators */}
            {site.images && site.images.length > 1 && (
              <View style={styles.imageIndicators}>
                {site.images.map((_, i) => (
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
        </View>

        <View style={styles.content}>
          {/* Header Info */}
          <View style={styles.headerInfo}>
            <View style={styles.headerMain}>
              <View style={styles.headerTitleRow}>
                <Text variant="h1" weight="bold" color="foreground" style={styles.siteName}>
                  {site.name}
                </Text>
                <Badge
                  variant={site.geofenceEnabled ? 'success' : 'outline'}
                  size="sm"
                >
                  {site.geofenceEnabled ? 'GEOFENCED' : 'NO GEOFENCE'}
                </Badge>
              </View>
              <Text variant="mono" weight="medium" color="muted" style={[styles.siteId, { fontFamily: theme.typography.fontFamily.mono }]}>
                {site.id}
              </Text>
              <Text variant="body-sm" color="muted" style={styles.siteAddress}>
                {site.address}
                {site.city && `, ${site.city}`}
                {site.state && `, ${site.state}`}
                {site.pincode && ` - ${site.pincode}`}
              </Text>
            </View>
            <View style={styles.headerCoords}>
              <Text variant="caption" color="muted" style={styles.coordLabel}>COORDINATES</Text>
              <Text variant="mono" weight="medium" color="foreground" style={[styles.coordValue, { fontFamily: theme.typography.fontFamily.mono }]}>
                {site.coordinates.latitude.toFixed(6)}, {site.coordinates.longitude.toFixed(6)}
              </Text>
            </View>
          </View>

          {/* Manager Info */}
          <Card variant="outlined" style={styles.managerCard}>
            <View style={styles.managerRow}>
              <Avatar
                name={site.managerName}
                size="md"
                style={styles.managerAvatar}
              />
              <View style={styles.managerInfo}>
                <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: theme.typography.fontFamily.mono }}>
                  {site.managerName}
                </Text>
                <Text variant="caption" color="muted">SITE MANAGER</Text>
              </View>
              <Button variant="ghost" size="sm" onPress={() => {}}>
                <Icon name="call-outline" size={18} color={theme.colors.primary} />
              </Button>
            </View>
          </Card>

          {/* Key Metrics */}
          <View style={styles.section}>
            <Text variant="caption" color="muted" style={styles.sectionTitle}>
              SITE METRICS
            </Text>
            <View style={styles.metricsGrid}>
              <Card variant="elevated" style={styles.metricCard}>
                <Text variant="caption" color="muted" style={styles.metricLabel}>ACTIVE VEHICLES</Text>
                <Text variant="h2" weight="bold" color="primary" style={{ fontFamily: theme.typography.fontFamily.mono }}>
                  {site.activeVehiclesCount}
                </Text>
              </Card>
              <Card variant="elevated" style={styles.metricCard}>
                <Text variant="caption" color="muted" style={styles.metricLabel}>TOTAL BOOKINGS</Text>
                <Text variant="h2" weight="bold" color="foreground" style={{ fontFamily: theme.typography.fontFamily.mono }}>
                  {site.totalBookings}
                </Text>
              </Card>
              <Card variant="elevated" style={styles.metricCard}>
                <Text variant="caption" color="muted" style={styles.metricLabel}>AREA</Text>
                <Text variant="h2" weight="bold" color="foreground" style={{ fontFamily: theme.typography.fontFamily.mono }}>
                  {site.areaSqFt ? `${(site.areaSqFt / 100000).toFixed(1)} LAKH SQ FT` : 'N/A'}
                </Text>
              </Card>
              <Card variant="elevated" style={styles.metricCard}>
                <Text variant="caption" color="muted" style={styles.metricLabel}>SAFETY SCORE</Text>
                <Text variant="h2" weight="bold" color={site.safetyScore && site.safetyScore >= 8 ? 'success' : site.safetyScore && site.safetyScore >= 6 ? 'warning' : 'destructive'} style={{ fontFamily: theme.typography.fontFamily.mono }}>
                  {site.safetyScore ? `${site.safetyScore}/10` : 'N/A'}
                </Text>
              </Card>
            </View>
          </View>

          {/* Requirements */}
          <View style={styles.section}>
            <Text variant="caption" color="muted" style={styles.sectionTitle}>
              EQUIPMENT REQUIREMENTS
            </Text>
            <View style={styles.requirementsGrid}>
              {site.requiredEquipment?.map((req, i) => (
                <Card key={i} variant="outlined" style={styles.requirementCard}>
                  <View style={styles.reqHeader}>
                    <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: theme.typography.fontFamily.mono }}>
                      {req.type.replace('_', ' ').toUpperCase()}
                    </Text>
                    <Badge variant="info" size="sm">
                      QTY: {req.quantity}
                    </Badge>
                  </View>
                  <View style={styles.reqDetails}>
                    <View style={styles.reqDetail}>
                      <Text variant="caption" color="muted" style={{ fontFamily: theme.typography.fontFamily.mono }}>DURATION</Text>
                      <Text variant="body-sm" weight="medium" color="foreground">{req.durationDays} DAYS</Text>
                    </View>
                    <View style={styles.reqDetail}>
                      <Text variant="caption" color="muted" style={{ fontFamily: theme.typography.fontFamily.mono }}>SHIFT</Text>
                      <Text variant="body-sm" weight="medium" color="foreground">{req.shiftHours}H</Text>
                    </View>
                    <View style={styles.reqDetail}>
                      <Text variant="caption" color="muted" style={{ fontFamily: theme.typography.fontFamily.mono }}>OPERATOR</Text>
                      <Text variant="body-sm" weight="medium" color={req.operatorRequired ? 'success' : 'muted'}>
                        {req.operatorRequired ? 'REQUIRED' : 'OPTIONAL'}
                      </Text>
                    </View>
                  </View>
                  {req.specifications && (
                    <View style={styles.reqSpecs}>
                      <Text variant="caption" color="muted" style={{ fontFamily: theme.typography.fontFamily.mono }}>SPECS</Text>
                      <Text variant="body-sm" color="foreground">{req.specifications}</Text>
                    </View>
                  )}
                </Card>
              )) || (
                <Card variant="outlined" style={styles.requirementCard}>
                  <Text variant="caption" color="muted">NO SPECIFIC REQUIREMENTS LISTED</Text>
                </Card>
              )}
            </View>
          </View>

          {/* Vehicles at Site */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text variant="caption" color="muted" style={styles.sectionTitle}>
                VEHICLES ON SITE ({vehiclesAtSite.length})
              </Text>
              {vehiclesAtSite.length > 0 && (
                <Button variant="ghost" size="sm" onPress={() => {}}>
                  VIEW ALL
                </Button>
              )}
            </View>
            {vehiclesAtSite.length > 0 ? (
              <View style={styles.vehiclesList}>
                {vehiclesAtSite.slice(0, 3).map((vehicle) => (
                  <Card key={vehicle.id} variant="outlined" style={styles.vehicleRow} onPress={() => router.push(`/fleet/${vehicle.id}`)}>
                    <View style={styles.vehicleRowLeft}>
                      <View
                        style={[
                          styles.vehicleTypeIcon,
                          { backgroundColor: getTypeColor(vehicle.type) },
                        ]}
                      >
                        <Icon name={getTypeIcon(vehicle.type)} size={20} color="#0a0a0a" />
                      </View>
                      <View style={styles.vehicleRowInfo}>
                        <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: theme.typography.fontFamily.mono }}>
                          {vehicle.id} — {vehicle.model}
                        </Text>
                        <Text variant="caption" color="muted" style={{ fontFamily: theme.typography.fontFamily.mono }}>
                          {vehicle.type.replace('_', ' ').toUpperCase()} • {formatCurrency(vehicle.ratePerHour)}/hr
                        </Text>
                      </View>
                    </View>
                    <View style={styles.vehicleRowRight}>
                      <Badge
                        variant={
                          vehicle.status === 'available' ? 'success' :
                          vehicle.status === 'busy' ? 'warning' : 'danger'
                        }
                        size="sm"
                      >
                        {vehicle.status.toUpperCase()}
                      </Badge>
                      <Icon name="chevron-forward-outline" size={20} color={theme.colors.muted} style={{ marginLeft: 8 }} />
                    </View>
                  </Card>
                ))}
              </View>
            ) : (
              <Card variant="outlined" style={styles.emptyState}>
                <Icon name="construct-outline" size={32} color={theme.colors.muted} style={{ marginBottom: 8 }} />
                <Text variant="body-sm" color="muted">NO VEHICLES CURRENTLY DEPLOYED</Text>
              </Card>
            )}
          </View>

          {/* Safety & Compliance */}
          <View style={styles.section}>
            <Text variant="caption" color="muted" style={styles.sectionTitle}>
              SAFETY & COMPLIANCE
            </Text>
            <View style={styles.safetyGrid}>
              <Card variant="outlined" style={styles.safetyCard}>
                <Icon name="shield-checkmark-outline" size={24} color={theme.colors.success} style={styles.safetyIcon} />
                <View style={styles.safetyInfo}>
                  <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: theme.typography.fontFamily.mono }}>
                    PPE REQUIRED
                  </Text>
                  <Text variant="caption" color="muted">{site.ppeRequired ? 'YES - FULL KIT' : 'BASIC'}</Text>
                </View>
              </Card>
              <Card variant="outlined" style={styles.safetyCard}>
                <Icon name="document-outline" size={24} color={theme.colors.primary} style={styles.safetyIcon} />
                <View style={styles.safetyInfo}>
                  <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: theme.typography.fontFamily.mono }}>
                    PERMITS
                  </Text>
                  <Text variant="caption" color="muted">{site.permits?.length || 0} ACTIVE</Text>
                </View>
              </Card>
              <Card variant="outlined" style={styles.safetyCard}>
                <Icon name="alert-circle-outline" size={24} color={theme.colors.warning} style={styles.safetyIcon} />
                <View style={styles.safetyInfo}>
                  <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: theme.typography.fontFamily.mono }}>
                    HAZARDS
                  </Text>
                  <Text variant="caption" color="muted">{site.hazards?.length || 0} IDENTIFIED</Text>
                </View>
              </Card>
              <Card variant="outlined" style={styles.safetyCard}>
                <Icon name="medical-outline" size={24} color={theme.colors.info} style={styles.safetyIcon} />
                <View style={styles.safetyInfo}>
                  <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: theme.typography.fontFamily.mono }}>
                    FIRST AID
                  </Text>
                  <Text variant="caption" color="muted">{site.firstAidAvailable ? 'ON SITE' : 'NEAREST: 5KM'}</Text>
                </View>
              </Card>
            </View>
          </View>

          {/* Notes */}
          {site.notes && (
            <View style={styles.section}>
              <Text variant="caption" color="muted" style={styles.sectionTitle}>
                SITE NOTES
              </Text>
              <Card variant="elevated" style={styles.notesCard}>
                <Text variant="body-sm" color="foreground">{site.notes}</Text>
              </Card>
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.actionBar}>
            <Button variant="outline" size="lg" fullWidth onPress={() => router.push(`/chat/${site.managerId}`)}>
              <Icon name="chatbubble-outline" size={20} color={theme.colors.primary} style={{ marginRight: 8 }} />
              CONTACT MANAGER
            </Button>
            <Button variant="primary" size="lg" fullWidth onPress={() => router.push(`/booking/new?siteId=${site.id}`)}>
              <Icon name="add-outline" size={20} color={theme.colors.primaryForeground} style={{ marginRight: 8 }} />
              BOOK EQUIPMENT HERE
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
    piling_rig: 'construct-outline',
    concrete_pump: 'construct-outline',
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
    piling_rig: '#8E44AD',
    concrete_pump: '#34495E',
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
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    letterSpacing: 1,
  },
  statusOverlay: {
    position: 'absolute',
    top: 16,
    left: 16,
    zIndex: 10,
  },
  typeOverlay: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
  },
  typeBadge: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderColor: 'rgba(255, 193, 7, 0.5)',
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
    backgroundColor: '#FFB800',
    width: 24,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    gap: 20,
  },
  headerInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 8,
  },
  headerMain: {
    flex: 1,
    gap: 4,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  siteName: {
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    letterSpacing: 0.5,
  },
  siteId: {
    marginTop: 2,
  },
  siteAddress: {
    marginTop: 4,
    lineHeight: 20,
  },
  headerCoords: {
    alignItems: 'flex-end',
    gap: 2,
  },
  coordLabel: {
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    letterSpacing: 1,
    fontSize: 9,
  },
  coordValue: {
    fontSize: 12,
  },
  managerCard: {
    marginTop: 4,
  },
  managerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  managerAvatar: {
    flexShrink: 0,
  },
  managerInfo: {
    flex: 1,
    gap: 2,
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    letterSpacing: 1,
    marginLeft: 4,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metricCard: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
    alignItems: 'center',
    gap: 4,
  },
  metricLabel: {
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    fontSize: 9,
    letterSpacing: 1,
    textAlign: 'center',
  },
  requirementsGrid: {
    gap: 10,
  },
  requirementCard: {
    padding: 14,
    gap: 10,
  },
  reqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reqDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  reqDetail: {
    gap: 2,
    minWidth: '30%',
  },
  reqSpecs: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
    gap: 4,
  },
  vehiclesList: {
    gap: 8,
  },
  vehicleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    gap: 12,
  },
  vehicleRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  vehicleTypeIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vehicleRowInfo: {
    gap: 2,
  },
  vehicleRowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  emptyState: {
    alignItems: 'center',
    padding: 32,
    gap: 8,
  },
  safetyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  safetyCard: {
    flex: 1,
    minWidth: '45%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
  },
  safetyIcon: {
    flexShrink: 0,
  },
  safetyInfo: {
    gap: 2,
  },
  notesCard: {
    padding: 16,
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