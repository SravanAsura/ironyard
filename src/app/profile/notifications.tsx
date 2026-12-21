// ============================================
// IRONYARD - Notifications Settings
// ============================================

import React from 'react';
import { View, StyleSheet, Switch, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Ionicons } from '@/components/ui';

export default function NotificationsScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();

  const [pushEnabled, setPushEnabled] = React.useState(true);
  const [emailEnabled, setEmailEnabled] = React.useState(false);
  const [smsEnabled, setSmsEnabled] = React.useState(true);
  const [bookingUpdates, setBookingUpdates] = React.useState(true);
  const [promotions, setPromotions] = React.useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            NOTIFICATIONS
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            MANAGE YOUR ALERT PREFERENCES
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            PUSH NOTIFICATIONS
          </Text>
          <View style={styles.settingRow}>
            <Text variant="body" color="foreground">Enable push notifications</Text>
            <Switch
              value={pushEnabled}
              onValueChange={setPushEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          </View>
        </Card>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            NOTIFICATION TYPES
          </Text>

          <SettingRow
            icon="notifications-outline"
            title="Booking Updates"
            subtitle="New bookings, status changes, and reminders"
            value={bookingUpdates}
            onValueChange={setBookingUpdates}
          />

          <View style={styles.divider} />

          <SettingRow
            icon="mail-outline"
            title="Email Notifications"
            subtitle="Receive email alerts for important updates"
            value={emailEnabled}
            onValueChange={setEmailEnabled}
          />

          <View style={styles.divider} />

          <SettingRow
            icon="chatbubble-outline"
            title="SMS Alerts"
            subtitle="Critical alerts via SMS"
            value={smsEnabled}
            onValueChange={setSmsEnabled}
          />

          <View style={styles.divider} />

          <SettingRow
            icon="pricetag-outline"
            title="Promotional Offers"
            subtitle="Special deals and discounts"
            value={promotions}
            onValueChange={setPromotions}
          />
        </Card>

        <Button variant="outline" onPress={() => router.back()} style={styles.backBtn}>
          BACK TO SETTINGS
        </Button>
      </View>
    </View>
  );
}

const SettingRow = ({ icon, title, subtitle, value, onValueChange }: {
  icon: string;
  title: string;
  subtitle: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.settingRow}>
      <View style={styles.settingLeft}>
        <Ionicons name={icon as any} size={20} color={colors.primary} />
        <View style={{ marginLeft: 12 }}>
          <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: 'JetBrainsMono-Medium' }}>
            {title}
          </Text>
          <Text variant="caption" color="muted">
            {subtitle}
          </Text>
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border, true: colors.primary }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF8F3',
  },
  content: {
    padding: 16,
    paddingTop: 60,
    maxWidth: 1100,
    width: '100%',
    alignSelf: 'center' as const,
  },
  header: {
    marginBottom: 24,
  },
  headerSubtitle: {
    marginTop: 4,
    letterSpacing: 1,
  },
  card: {
    marginBottom: 16,
    padding: 12,
  },
  sectionTitle: {
    marginBottom: 12,
    letterSpacing: 1,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8DFD6',
    marginVertical: 8,
    marginHorizontal: 4,
  },
  backBtn: {
    marginTop: 8,
    marginBottom: 40,
  },
});