// ============================================
// IRONYARD - Terms of Service
// ============================================

import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Text, Button, Card } from '@/components/ui';
import { colors as themeColors } from '@/styles/theme';

export default function TermsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            TERMS OF SERVICE
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            LAST UPDATED: DEC 21, 2026
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            1. ACCEPTANCE OF TERMS
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            By accessing or using the IronYard Expo mobile application and services, you agree to be bound by these Terms of Service. If you do not agree to all the terms and conditions, you may not access or use the application.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            2. USE OF SERVICES
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            The services provided are for personal or business use related to heavy equipment marketplace activities. You agree to use the services in accordance with all applicable laws and regulations.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            3. USER ACCOUNTS
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account. You agree to notify us immediately of any unauthorized access.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            4. PRICING AND PAYMENTS
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            Listing fees, service charges, and other charges are disclosed at the time of listing or transaction. All payments must be made through the approved payment methods in the application.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            5. INTELLECTUAL PROPERTY
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            All content, features, and functionality in the IronYard Expo application are owned by or licensed to IronYard Expo and protected by intellectual property laws.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            6. DISCLAIMER OF WARRANTIES
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            The services are provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the services will be uninterrupted, secure, or error-free.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            7. LIMITATION OF LIABILITY
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            To the fullest extent permitted by law, IronYard Expo shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            8. TERMINATION
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            We may terminate or suspend your account and bar access to the services immediately upon written notice to you for any reason whatsoever.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            9. GOVERNING LAW
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            These terms are governed by the laws of India. Any disputes arising from use of the services will be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.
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