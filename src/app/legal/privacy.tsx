// ============================================
// IRONYARD - Privacy Policy
// ============================================

import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors as themeColors } from '@/styles/theme';
import { Text, Button, Card } from '@/components/ui';

export default function PrivacyScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            PRIVACY POLICY
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            LAST UPDATED: DEC 21, 2026
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            1. INFORMATION WE COLLECT
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            We collect information you provide directly to us, including your name, email address, phone number, business information, vehicle specifications, and payment details.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            2. HOW WE USE YOUR INFORMATION
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            To provide and improve our services:
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            • Create and manage your account
            • Facilitate buying, selling, and renting of equipment
            • Process payments and transactions
            • Communicate with you about your account and services
            • Improve our platform and user experience
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            3. INFORMATION SHARING
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            We do not sell your personal information. We may share information with:
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            • Service providers who assist in operating our platform
            • Law enforcement when required by law
            • Other users as necessary for equipment transactions
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            4. DATA PROTECTION
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            We implement appropriate security measures to protect your information, including encryption, access controls, and regular security assessments.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            5. YOUR RIGHTS
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            You have the right to access, correct, or delete your personal information. You may also withdraw your consent for processing and object to certain uses.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            6. DATA RETENTION
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            We retain your information for as long as necessary to provide our services and fulfill legitimate business interests, or as required by law.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            7. INTERNATIONAL TRANSFERS
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            Your information may be transferred to and processed in countries different from your own, with appropriate safeguards in place.
          </Text>

          <Button variant="outline" style={styles.contactBtn}>
            CONTACT US
          </Button>
        </Card>

        <Button variant="outline" onPress={() => router.back()} style={styles.backBtn}>
          BACK
        </Button>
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
  sectionTitle: {
    marginTop: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  paragraph: {
    marginBottom: 12,
    lineHeight: 20,
  },
  contactBtn: {
    marginTop: 24,
  },
  backBtn: {
    marginBottom: 40,
  },
});