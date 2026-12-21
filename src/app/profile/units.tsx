// ============================================
// IRONYARD - Units Settings
// ============================================

import React from 'react';
import { View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Ionicons } from '@/components/ui';

type UnitOption = { id: string; label: string; description: string };

export default function UnitsScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const [selectedUnits, setSelectedUnits] = React.useState('metric');

  const unitOptions: UnitOption[] = [
    { id: 'metric', label: 'Metric', description: 'Meters, Kilometers, Liters' },
    { id: 'imperial', label: 'Imperial', description: 'Feet, Miles, Gallons' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            MEASUREMENT UNITS
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            CHOOSE YOUR PREFERRED SYSTEM
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            DISTANCE & HEIGHT
          </Text>

          {unitOptions.map((option) => (
            <Pressable
              key={option.id}
              style={[
                styles.unitRow,
                selectedUnits === option.id && styles.unitSelected,
              ]}
              onPress={() => setSelectedUnits(option.id)}
            >
              <View style={styles.unitLeft}>
                <Ionicons
                  name={
                    option.id === 'metric'
                      ? 'arrow-up-outline'
                      : 'arrow-up-right-outline'
                  }
                  size={20}
                  color={colors.primary}
                />
                <View style={{ marginLeft: 12 }}>
                  <Text variant="body" color="foreground">{option.label}</Text>
                  <Text variant="caption" color="muted">{option.description}</Text>
                </View>
              </View>
              {selectedUnits === option.id && (
                <Ionicons name="checkmark" size={24} color={colors.primary} />
              )}
            </Pressable>
          ))}
        </Card>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            VOLUME
          </Text>

          <View style={styles.unitRow}>
            <View style={styles.unitLeft}>
              <Ionicons name="cube-outline" size={20} color={colors.primary} />
              <View style={{ marginLeft: 12 }}>
                <Text variant="body" color="foreground">Fuel Volume</Text>
                <Text variant="caption" color="muted">Display in {selectedUnits === 'metric' ? 'Liters' : 'Gallons'}</Text>
              </View>
            </View>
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
  sectionTitle: {
    marginBottom: 12,
    letterSpacing: 1,
  },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  unitSelected: {
    backgroundColor: '#FFFEFB',
    borderRadius: 8,
  },
  unitLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backBtn: {
    marginTop: 8,
    marginBottom: 40,
  },
});