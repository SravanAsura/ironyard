// ============================================
// IRONYARD - Settings Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Switch, Alert, Platform, Pressable } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Avatar, Input, Ionicons } from '@/components/ui';
import { useAuthStore } from '@/store';
import { useRouter } from 'expo-router';
import { typography, colors as themeColors } from '@/styles/theme';

export default function SettingsScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const { user, clearAuth } = useAuthStore();

  const [pushEnabled, setPushEnabled] = React.useState(true);
  const [emailEnabled, setEmailEnabled] = React.useState(false);
  const [smsEnabled, setSmsEnabled] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(true);
  const [biometricEnabled, setBiometricEnabled] = React.useState(false);
  const [autoAccept, setAutoAccept] = React.useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => { clearAuth(); router.replace('/auth'); } },
    ]);
  };

  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDeleteAccount = () => {
    Alert.alert(
      'DELETE ACCOUNT',
      'This action is irreversible. All your data, bookings, and history will be permanently deleted. Type "DELETE" to confirm.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            // In real app: await authApi.deleteAccount()
            clearAuth();
            router.replace('/auth');
          },
        },
      ]
    );
    setShowDeleteConfirm(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Account Section */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            ACCOUNT
          </Text>
          <Card variant="outlined" style={styles.accountCard}>
            <View style={styles.accountRow}>
              <Avatar
                name={user?.name || 'User'}
                size="xl"
                source={user?.avatar ? { uri: user.avatar } : undefined}
                style={styles.accountAvatar}
              />
              <View style={styles.accountInfo}>
                <Text variant="h3" weight="bold" color="foreground">
                  {user?.name || 'User Name'}
                </Text>
                <Text variant="mono" weight="medium" color="muted" style={{ fontFamily: typography.fontFamily.mono }}>
                  {user?.role?.toUpperCase()} • {user?.phone}
                </Text>
                <Text variant="caption" color="muted">
                  Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : '2024'}
                </Text>
              </View>
            </View>
            <Button variant="ghost" size="sm" fullWidth onPress={() => router.push('/profile/edit')} style={styles.editButton}>
              <Ionicons name="create-outline" size={18} color={colors.primary} style={{ marginRight: 6 }} />
              EDIT PROFILE
            </Button>
          </Card>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            NOTIFICATIONS
          </Text>
          <Card variant="outlined" style={styles.settingsCard}>
            <SettingRow
              icon="notifications-outline"
              title="PUSH NOTIFICATIONS"
              subtitle="Receive push notifications for bookings and updates"
              value={pushEnabled}
              onChange={setPushEnabled}
            />
            <Divider />
            <SettingRow
              icon="mail-outline"
              title="EMAIL NOTIFICATIONS"
              subtitle="Receive email updates for important events"
              value={emailEnabled}
              onChange={setEmailEnabled}
            />
            <Divider />
            <SettingRow
              icon="chatbubble-outline"
              title="SMS NOTIFICATIONS"
              subtitle="Receive SMS for OTP and critical alerts"
              value={smsEnabled}
              onChange={setSmsEnabled}
            />
          </Card>
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            APPEARANCE
          </Text>
          <Card variant="outlined" style={styles.settingsCard}>
            <SettingRow
              icon="moon-outline"
              title="DARK MODE"
              subtitle="Use dark theme (system default)"
              value={darkMode}
              onChange={setDarkMode}
            />
            <Divider />
            <SettingRow
              icon="language-outline"
              title="LANGUAGE"
              subtitle="English (India)"
              value={true}
              onChange={() => {}}
              showChevron
              onPress={() => {}}
            />
          </Card>
        </View>

        {/* Security */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            SECURITY
          </Text>
          <Card variant="outlined" style={styles.settingsCard}>
            <SettingRow
              icon="fingerprint-outline"
              title="BIOMETRIC LOGIN"
              subtitle="Use Face ID / Fingerprint to unlock"
              value={biometricEnabled}
              onChange={setBiometricEnabled}
            />
            <Divider />
            <SettingRow
              icon="lock-closed-outline"
              title="CHANGE PASSWORD"
              subtitle="Update your account password"
              value={true}
              onChange={() => {}}
              showChevron
              onPress={() => router.push('/profile/security')}
            />
            <Divider />
            <SettingRow
              icon="shield-checkmark-outline"
              title="TWO-FACTOR AUTH"
              subtitle="Add an extra layer of security"
              value={false}
              onChange={() => {}}
              showChevron
              onPress={() => router.push('/profile/security')}
            />
          </Card>
        </View>

        {/* Booking Preferences */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            BOOKING PREFERENCES
          </Text>
          <Card variant="outlined" style={styles.settingsCard}>
            <SettingRow
              icon="checkmark-circle-outline"
              title="AUTO-ACCEPT QUOTES"
              subtitle="Automatically accept quotes within your budget"
              value={autoAccept}
              onChange={setAutoAccept}
            />
            <Divider />
            <SettingRow
              icon="filter-outline"
              title="DEFAULT FILTERS"
              subtitle="Set preferred equipment types and rates"
              value={true}
              onChange={() => {}}
              showChevron
              onPress={() => router.push('/settings/filters')}
            />
            <Divider />
            <SettingRow
              icon="map-outline"
              title="DEFAULT SITE RADIUS"
              subtitle="50 km from current location"
              value={true}
              onChange={() => {}}
              showChevron
              onPress={() => router.push('/settings/radius')}
            />
          </Card>
        </View>

        {/* Data & Privacy */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            DATA & PRIVACY
          </Text>
          <Card variant="outlined" style={styles.settingsCard}>
            <SettingRow
              icon="download-outline"
              title="EXPORT MY DATA"
              subtitle="Download all your data in JSON format"
              value={true}
              onChange={() => {}}
              showChevron
              onPress={() => {}}
            />
            <Divider />
            <SettingRow
              icon="trash-outline"
              title="DELETE ACCOUNT"
              subtitle="Permanently delete your account and data"
              value={true}
              onChange={() => {}}
              showChevron
              destructive
              onPress={handleDeleteAccount}
            />
          </Card>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            SUPPORT
          </Text>
          <Card variant="outlined" style={styles.settingsCard}>
            <SettingRow
              icon="help-circle-outline"
              title="HELP CENTER"
              subtitle="FAQs, guides, and troubleshooting"
              value={true}
              onChange={() => {}}
              showChevron
              onPress={() => router.push('/support')}
            />
            <Divider />
            <SettingRow
              icon="chatbubble-outline"
              title="CONTACT SUPPORT"
              subtitle="Chat with our support team"
              value={true}
              onChange={() => {}}
              showChevron
              onPress={() => router.push('/support/chat')}
            />
            <Divider />
            <SettingRow
              icon="document-outline"
              title="TERMS OF SERVICE"
              subtitle="Read our terms and conditions"
              value={true}
              onChange={() => {}}
              showChevron
              onPress={() => {}}
            />
            <Divider />
            <SettingRow
              icon="shield-outline"
              title="PRIVACY POLICY"
              subtitle="How we handle your data"
              value={true}
              onChange={() => {}}
              showChevron
              onPress={() => {}}
            />
          </Card>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            ABOUT
          </Text>
          <Card variant="outlined" style={styles.settingsCard}>
            <SettingRow
              icon="information-circle-outline"
              title="VERSION"
              subtitle="1.0.0 (Build 100)"
              value={true}
              onChange={() => {}}
            />
            <Divider />
            <SettingRow
              icon="logo-github"
              title="OPEN SOURCE LICENSES"
              subtitle="View third-party licenses"
              value={true}
              onChange={() => {}}
              showChevron
              onPress={() => {}}
            />
          </Card>
        </View>

        {/* Logout */}
        <View style={styles.section}>
          <Button variant="danger" size="lg" fullWidth onPress={handleLogout} style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={20} color={colors.destructiveForeground} style={{ marginRight: 8 }} />
            LOGOUT
          </Button>
        </View>

        <View style={styles.footer}>
          <Text variant="caption" color="muted" style={styles.footerText}>
            IRONYARD v1.0.0 • BUILT FOR HEAVY INDUSTRY
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const SettingRow = ({
  icon,
  title,
  subtitle,
  value,
  onChange,
  showChevron = false,
  destructive = false,
  onPress,
}: {
  icon: string;
  title: string;
  subtitle: string;
  value: boolean;
  onChange: (value: boolean) => void;
  showChevron?: boolean;
  destructive?: boolean;
  onPress?: () => void;
}) => {
  const { colors, typography } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={styles.settingRow}
      android_ripple={{ color: colors.mutedForeground }}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.settingIcon, { backgroundColor: destructive ? themeColors.dangerBg : themeColors.cautionBg }]}>
          <Ionicons name={icon} size={22} color={destructive ? colors.destructive : colors.primary} />
        </View>
        <View style={styles.settingText}>
          <Text variant="mono" weight="semibold" color={destructive ? 'destructive' : 'foreground'} style={{ fontFamily: typography.fontFamily.mono }}>
            {title}
          </Text>
          <Text variant="caption" color="muted">{subtitle}</Text>
        </View>
      </View>
      <View style={styles.settingRight}>
        {showChevron ? (
          <Ionicons name="chevron-forward-outline" size={20} color={colors.muted} />
        ) : (
          <Switch
            value={value}
            onValueChange={onChange}
            trackColor={{ false: themeColors.border, true: colors.primary }}
            thumbColor={value ? colors.primaryForeground : '#fff'}
          />
        )}
      </View>
    </Pressable>
  );
};

const Divider = () => {
  const { colors } = useTheme();
  return <View style={[styles.divider, { backgroundColor: colors.border }]} />;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.bg,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    gap: 20,
    maxWidth: 1100,
    width: '100%',
    alignSelf: 'center' as const,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.mono,
    letterSpacing: 1,
    marginLeft: 4,
  },
  accountCard: {
    padding: 16,
    gap: 16,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  accountAvatar: {
    flexShrink: 0,
  },
  accountInfo: {
    flex: 1,
    gap: 2,
  },
  editButton: {
    marginTop: 4,
  },
  settingsCard: {
    gap: 0,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingText: {
    gap: 2,
  },
  settingRight: {
    alignItems: 'flex-end',
  },
  divider: {
    height: 1,
    marginHorizontal: 16,
  },
  logoutButton: {
    marginTop: 8,
  },
  footer: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  footerText: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 10,
    letterSpacing: 1,
  },
});