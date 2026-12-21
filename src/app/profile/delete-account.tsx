// ============================================
// IRONYARD - Delete Account
// ============================================

import React from 'react';
import { View, StyleSheet, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Ionicons } from '@/components/ui';

export default function DeleteAccountScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const [isProcessing, setIsProcessing] = React.useState(false);

  const handleDelete = async () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to permanently delete your account? This action cannot be undone.\n\nAll your data will be lost including:\n- Vehicle listings\n- Booking history\n- Payments\n- Documents',
      [
        { text: 'CANCEL', style: 'cancel' },
        {
          text: 'DELETE ACCOUNT',
          style: 'destructive',
          onPress: () => {
            setIsProcessing(true);
            setTimeout(() => {
              setIsProcessing(false);
              Alert.alert('Account Deleted', 'Your account has been deleted successfully.');
              router.replace('/auth');
            }, 2000);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            DELETE ACCOUNT
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            PERMANENTLY REMOVE YOUR ACCOUNT
          </Text>
        </View>

        <Card variant="outlined" style={styles.warningCard}>
          <View style={styles.warningIcon}>
            <Ionicons name="warning-outline" size={48} color={colors.caution} />
          </View>

          <Text variant="body" color="foreground" style={styles.warningTitle}>
            WARNING
          </Text>

          <Text variant="caption" color="muted" style={styles.warningText}>
            Deleting your account will permanently remove all your data including vehicle listings,
            booking history, payment information, and documents. This action cannot be undone.
          </Text>
        </Card>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            WHAT HAPPENS NEXT
          </Text>

          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={20} color={colors.primary} />
            <Text variant="caption" color="foreground" style={styles.infoText}>
              Your account will be permanently deleted within 30 days
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons name="download-outline" size={20} color={colors.primary} />
            <Text variant="caption" color="foreground" style={styles.infoText}>
              Download your data before deleting
            </Text>
          </View>
        </Card>

        <Button
          variant="danger"
          onPress={handleDelete}
          disabled={isProcessing}
          style={styles.deleteBtn}
        >
          {isProcessing ? 'DELETING...' : 'DELETE MY ACCOUNT'}
        </Button>

        <Button variant="outline" onPress={() => router.back()} style={styles.backBtn}>
          BACK TO SETTINGS
        </Button>
      </View>
    </View>
  );
}

const { Switch } = require('@/components/ui');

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
  warningCard: {
    alignItems: 'center',
    marginBottom: 16,
    padding: 20,
  },
  warningIcon: {
    marginBottom: 16,
  },
  warningTitle: {
    marginBottom: 12,
    letterSpacing: 1,
  },
  warningText: {
    textAlign: 'center',
    lineHeight: 20,
  },
  card: {
    marginBottom: 16,
    padding: 12,
  },
  sectionTitle: {
    marginBottom: 12,
    letterSpacing: 1,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    marginLeft: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8DFD6',
    marginVertical: 12,
    marginHorizontal: 4,
  },
  deleteBtn: {
    marginBottom: 16,
  },
  backBtn: {
    marginTop: 8,
    marginBottom: 40,
  },
});