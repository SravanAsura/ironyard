// ============================================
// IRONYARD - Payments Settings
// ============================================

import React from 'react';
import { View, StyleSheet, Switch, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Ionicons } from '@/components/ui';

export default function PaymentsScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();

  const [autoPayEnabled, setAutoPayEnabled] = React.useState(true);
  const [emailInvoicing, setEmailInvoicing] = React.useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            PAYMENT METHODS
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            MANAGE YOUR PAYMENTS
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <View style={styles.paymentRow}>
            <View style={styles.paymentIcon}>
              <Ionicons name="card" size={24} color={colors.primary} />
            </View>
            <View style={styles.paymentInfo}>
              <Text variant="body" color="foreground">Visa ending in 4242</Text>
              <Text variant="caption" color="muted">Expires 12/25</Text>
            </View>
            <Pressable style={styles.editBtn}>
              <Ionicons name="pencil-outline" size={20} color={colors.primary} />
            </Pressable>
          </View>
        </Card>

        <Card variant="outlined" style={styles.card}>
          <View style={styles.paymentRow}>
            <View style={styles.paymentIcon}>
              <Ionicons name="wallet-outline" size={24} color={colors.success} />
            </View>
            <View style={styles.paymentInfo}>
              <Text variant="body" color="foreground">Bank Account</Text>
              <Text variant="caption" color="muted">Chase • *****7891</Text>
            </View>
            <Pressable style={styles.editBtn}>
              <Ionicons name="checkmark-circle" size={24} color={colors.success} />
            </Pressable>
          </View>
        </Card>

        <Button variant="outline" style={styles.addBtn}>
          ADD PAYMENT METHOD
        </Button>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            AUTOMATIC PAYMENTS
          </Text>
          <View style={styles.settingRow}>
            <Text variant="body" color="foreground">Auto-Pay Enabled</Text>
            <Switch
              value={autoPayEnabled}
              onValueChange={setAutoPayEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <Text variant="body" color="foreground">Email Invoices</Text>
            <Switch
              value={emailInvoicing}
              onValueChange={setEmailInvoicing}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          </View>
        </Card>

        <Button variant="outline" onPress={() => router.back()} style={styles.backBtn}>
          BACK TO SETTINGS
        </Button>
      </View>
    </View>
  );
}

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
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFEFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  paymentInfo: {
    flex: 1,
  },
  editBtn: {
    padding: 8,
  },
  addBtn: {
    marginBottom: 16,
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