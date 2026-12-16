// ============================================
// IRONYARD - Fallback for unbuilt routes (Warm Fleet)
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Badge } from '@/components/ui';
import { Ionicons } from '@expo/vector-icons';
import { colors as themeColors } from '@/styles/theme';

export default function MissingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const path = Array.isArray(params.missing) ? params.missing.join('/') : (params.missing ?? '');

  const title = path
    .split('/')
    .pop()
    ?.replace(/-/g, ' ')
    .toUpperCase() || 'THIS PAGE';

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            {title}
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            COMING SOON
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <View style={styles.iconWrap}>
            <Ionicons name="construct-outline" size={28} color={themeColors.primary} />
          </View>
          <Text variant="body" weight="medium" color="foreground" style={styles.cardTitle}>
            This section is under construction
          </Text>
          <Text variant="caption" color="muted" style={styles.cardText}>
            We're building this page as part of the new IronYard experience. In the meantime, you can head back and continue where you left off.
          </Text>
          <Badge variant="warning">IN PROGRESS</Badge>
        </Card>

        <View style={styles.actions}>
          <Button variant="outline" onPress={() => router.back()} style={styles.actionBtn}>
            GO BACK
          </Button>
          <Button variant="primary" onPress={() => router.replace('/(tabs)/(index)')} style={styles.actionBtn}>
            HOME
          </Button>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: themeColors.bg,
  },
  scrollView: {
    flex: 1,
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
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: themeColors.cautionBg,
    borderWidth: 1,
    borderColor: themeColors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    marginBottom: 8,
  },
  cardText: {
    marginBottom: 16,
    lineHeight: 18,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
    marginBottom: 40,
  },
  actionBtn: {
    flex: 1,
  },
});
