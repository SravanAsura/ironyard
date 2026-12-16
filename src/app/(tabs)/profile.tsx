// ============================================
// IRONYARD - Profile Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { colors as themeColors } from '@/styles/theme';
import { Text, Card, CardHeader, CardContent, Button, Badge, Avatar, Input } from '@/components/ui';
import { useAuthStore } from '@/store';
import { useBookingStore } from '@/store';
import { UserRole } from '@/types';

export default function ProfileScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const { user, isAuthenticated, updateUser, clearAuth } = useAuthStore();
  const { bookings, getPastBookings } = useBookingStore();

  const pastBookings = getPastBookings();
  const totalSpent = pastBookings.reduce((sum, b) => sum + b.totalAmount, 0);
  const avgRating = user?.rating || 0;

  const handleSignOut = () => {
    clearAuth();
    router.replace('/auth');
  };

  if (!isAuthenticated || !user) {
    return (
      <View style={styles.container}>
        <View style={styles.authPrompt}>
          <Text variant="h2" weight="bold" color="foreground" style={styles.authTitle}>
            SIGN IN REQUIRED
          </Text>
          <Text variant="body" color="muted" style={styles.authText}>
            Access your profile, bookings, and settings
          </Text>
          <Button variant="primary" size="lg" fullWidth onPress={() => router.push('/auth')}>
            SIGN IN
          </Button>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarWrapper}>
          <Avatar name={user.name} size="xl" status="online" />
        </View>
        <View style={styles.profileInfo}>
          <Text variant="h2" weight="bold" color="foreground">
            {user.name}
          </Text>
          <View style={styles.profileMeta}>
            <Text variant="mono" color="muted" style={{ fontFamily: typography.fontFamily.mono }}>
              {user.phone}
            </Text>
            <Text variant="mono" color="muted" style={{ fontFamily: typography.fontFamily.mono }}>
              {user.email}
            </Text>
          </View>
          <View style={styles.profileBadges}>
            <Badge variant={user.verified ? 'success' : 'outline'} size="sm" dot>
              VERIFIED
            </Badge>
            <Badge variant={user.kycStatus === 'verified' ? 'success' : 'warning'} size="sm" dot>
              KYC: {user.kycStatus.toUpperCase()}
            </Badge>
            <Badge variant="outline" size="sm">
              {user.role.toUpperCase()}
            </Badge>
          </View>
        </View>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <StatItem label="TOTAL BOOKINGS" value={bookings.length} unit="" />
        <StatItem label="COMPLETED" value={pastBookings.length} unit="" />
        <StatItem label="TOTAL SPENT" value={Math.floor(totalSpent / 1000)} unit="K" />
        <StatItem label="RATING" value={avgRating.toFixed(1)} unit="/5.0" />
      </View>

      {/* Sections */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text variant="h4" weight="semibold" color="foreground">ACCOUNT</Text>
        </View>
        <Card variant="outlined" padding="md">
          <SettingsRow
            icon="👤"
            label="PERSONAL INFO"
            value={`${user.name} • ${user.phone}`}
            onPress={() => router.push('/profile/edit')}
          />
          <SettingsRow
            icon="🔐"
            label="SECURITY"
            value="CHANGE PASSWORD • 2FA"
            onPress={() => router.push('/profile/security')}
          />
          <SettingsRow
            icon="📱"
            label="NOTIFICATIONS"
            value="PUSH • EMAIL • SMS"
            onPress={() => router.push('/profile/notifications')}
          />
          <SettingsRow
            icon="💳"
            label="PAYMENT METHODS"
            value="RAZORPAY • UPI • CARD"
            onPress={() => router.push('/profile/payments')}
          />
        </Card>
      </View>

      {/* Documents Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text variant="h4" weight="semibold" color="foreground">DOCUMENTS</Text>
        </View>
        <Card variant="outlined" padding="md">
          <SettingsRow
            icon="📄"
            label="PAN CARD"
            value="VERIFIED"
            badgeVariant="success"
            onPress={() => router.push('/profile/documents/pan')}
          />
          <SettingsRow
            icon="🆔"
            label="AADHAAR"
            value="VERIFIED"
            badgeVariant="success"
            onPress={() => router.push('/profile/documents/aadhaar')}
          />
          <SettingsRow
            icon="🏢"
            label="GST CERTIFICATE"
            value={user.role === 'customer' ? 'NOT REQUIRED' : 'PENDING'}
            badgeVariant={user.role === 'customer' ? 'outline' : 'warning'}
            onPress={() => router.push('/profile/documents/gst')}
          />
          <SettingsRow
            icon="📋"
            label="COMPANY REGISTRATION"
            value={user.role === 'customer' ? 'NOT REQUIRED' : 'PENDING'}
            badgeVariant={user.role === 'customer' ? 'outline' : 'warning'}
            onPress={() => router.push('/profile/documents/company')}
          />
        </Card>
      </View>

      {/* Preferences */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text variant="h4" weight="semibold" color="foreground">PREFERENCES</Text>
        </View>
        <Card variant="outlined" padding="md">
          <SettingsRow
            icon="🌙"
            label="DARK MODE"
            value="SYSTEM"
            onPress={() => router.push('/profile/appearance')}
          />
          <SettingsRow
            icon="🌐"
            label="LANGUAGE"
            value="ENGLISH (IN)"
            onPress={() => router.push('/profile/language')}
          />
          <SettingsRow
            icon="💰"
            label="CURRENCY"
            value="INR (₹)"
            onPress={() => router.push('/profile/currency')}
          />
          <SettingsRow
            icon="📊"
            label="UNITS"
            value="METRIC"
            onPress={() => router.push('/profile/units')}
          />
        </Card>
      </View>

      {/* Support */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text variant="h4" weight="semibold" color="foreground">SUPPORT</Text>
        </View>
        <Card variant="outlined" padding="md">
          <SettingsRow
            icon="💬"
            label="HELP CENTER"
            value="FAQS • GUIDES"
            onPress={() => router.push('/support/help')}
          />
          <SettingsRow
            icon="🐛"
            label="REPORT ISSUE"
            value="BUGS • FEEDBACK"
            onPress={() => router.push('/support/issue')}
          />
          <SettingsRow
            icon="📞"
            label="CONTACT SUPPORT"
            value="CALL • EMAIL • CHAT"
            onPress={() => router.push('/support/contact')}
          />
          <SettingsRow
            icon="⚖️"
            label="LEGAL & COMPLIANCE"
            value="TERMS • PRIVACY • DPDP"
            onPress={() => router.push('/support/legal')}
          />
        </Card>
      </View>

      {/* Danger Zone */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text variant="h4" weight="semibold" color="foreground">DANGER ZONE</Text>
        </View>
        <Card variant="outlined" padding="md">
          <SettingsRow
            icon="🗑️"
            label="DELETE ACCOUNT"
            value="PERMANENTLY REMOVE DATA"
            badgeVariant="danger"
            onPress={() => router.push('/profile/delete-account')}
            destructive
          />
        </Card>
      </View>

      {/* Sign Out */}
      <View style={styles.signOutSection}>
        <Pressable onPress={handleSignOut} style={styles.signOutButton} android_ripple={{ color: colors.mutedForeground }}>
          <Text style={styles.signOutIcon}>🚪</Text>
          <Text variant="mono" weight="medium" color="destructive" style={{ fontFamily: typography.fontFamily.mono }}>
            SIGN OUT
          </Text>
        </Pressable>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text variant="caption" color="muted" style={styles.footerText}>
          IRONYARD v1.0.0
        </Text>
        <Text variant="caption" color="muted" style={styles.footerText}>
          BUILD: {__DEV__ ? 'DEVELOPMENT' : 'PRODUCTION'}
        </Text>
      </View>
    </ScrollView>
  );
}

// ============================================
// Sub-components
// ============================================

interface StatItemProps {
  label: string;
  value: number | string;
  unit: string;
}

const StatItem = ({ label, value, unit }: StatItemProps) => {
  const { colors, typography } = useTheme();

  return (
    <View style={styles.statItem}>
      <Text variant="h3" weight="bold" color="foreground" style={{ fontFamily: typography.fontFamily.mono }}>
        {value}
        {unit && <Text variant="caption" weight="medium" color="muted" style={{ fontFamily: typography.fontFamily.mono, marginLeft: 4 }}>{unit}</Text>}
      </Text>
      <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono, textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </Text>
    </View>
  );
};

interface SettingsRowProps {
  icon: string;
  label: string;
  value: string;
  badgeVariant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'outline' | 'premium';
  onPress: () => void;
  destructive?: boolean;
}

const SettingsRow = ({ icon, label, value, badgeVariant = 'outline', onPress, destructive }: SettingsRowProps) => {
  const { colors, spacing, typography } = useTheme();

  return (
    <Pressable onPress={onPress} style={styles.settingsRow} android_ripple={{ color: colors.mutedForeground }}>
      <View style={styles.settingsIcon}>
        <Text style={styles.settingsIconText}>{icon}</Text>
      </View>
      <View style={styles.settingsContent}>
        <Text variant="mono" weight="medium" color={destructive ? 'destructive' : 'foreground'} style={{ fontFamily: typography.fontFamily.mono, fontSize: 13 }}>
          {label}
        </Text>
        <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono, fontSize: 10 }}>
          {value}
        </Text>
      </View>
      <View style={styles.settingsTrailing}>
        <Badge variant={badgeVariant} size="sm">{value}</Badge>
        <Text style={styles.chevron}>›</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.bg,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    gap: 24,
    maxWidth: 1100,
    width: '100%',
    alignSelf: 'center' as const,
  },
  authPrompt: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 16,
  },
  authTitle: {
    textAlign: 'center',
  },
  authText: {
    textAlign: 'center',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 8,
  },
  avatarWrapper: {},
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  profileMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginTop: 4,
  },
  profileBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  statItem: {
    flex: 1,
    minWidth: '40%',
    gap: 4,
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    marginBottom: 4,
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: themeColors.border,
  },
  settingsIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: themeColors.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIconText: {
    fontSize: 18,
  },
  settingsContent: {
    flex: 1,
    marginLeft: 12,
    gap: 2,
  },
  settingsTrailing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chevron: {
    fontSize: 18,
    color: themeColors.mutedForeground,
    marginLeft: 8,
  },
  signOutSection: {
    marginTop: 8,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: themeColors.danger,
    borderRadius: 12,
    backgroundColor: themeColors.dangerBg,
  },
  signOutIcon: {
    fontSize: 20,
  },
  footer: {
    alignItems: 'center',
    gap: 4,
    paddingVertical: 24,
    borderTopWidth: 1,
    borderColor: themeColors.border,
    marginTop: 16,
  },
  footerText: {
    fontSize: 10,
    letterSpacing: 1,
  },
});