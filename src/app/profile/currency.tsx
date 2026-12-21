// ============================================
// IRONYARD - Currency Settings
// ============================================

import React from 'react';
import { View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Ionicons } from '@/components/ui';

type CurrencyOption = { code: string; name: string; symbol: string };

export default function CurrencyScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const [selectedCurrency, setSelectedCurrency] = React.useState('USD');

  const currencies: CurrencyOption[] = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            CURRENCY
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            SET YOUR PREFERRED CURRENCY
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            DISPLAY CURRENCY
          </Text>

          {currencies.map((curr) => (
            <Pressable
              key={curr.code}
              style={[
                styles.currencyRow,
                selectedCurrency === curr.code && styles.currencySelected,
              ]}
              onPress={() => setSelectedCurrency(curr.code)}
            >
              <View style={styles.currencyInfo}>
                <Text variant="body" color="foreground">{curr.symbol} {curr.name}</Text>
                <Text variant="caption" color="muted">({curr.code})</Text>
              </View>
              {selectedCurrency === curr.code && (
                <Ionicons name="checkmark" size={24} color={colors.primary} />
              )}
            </Pressable>
          ))}
        </Card>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            PRICING DISPLAY
          </Text>

          <View style={styles.settingRow}>
            <Text variant="body" color="foreground">Show Prices in Local Currency</Text>
            <Switch
              value={false}
              onValueChange={() => {}}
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
  card: {
    marginBottom: 16,
    padding: 12,
  },
  sectionTitle: {
    marginBottom: 12,
    letterSpacing: 1,
  },
  currencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8DFD6',
  },
  currencySelected: {
    backgroundColor: '#FFFEFB',
  },
  currencyInfo: {
    flex: 1,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  backBtn: {
    marginTop: 8,
    marginBottom: 40,
  },
});