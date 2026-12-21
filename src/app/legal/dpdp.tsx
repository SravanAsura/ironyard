// ============================================
// IRONYARD - Data Privacy and Disclosure Policy
// ============================================

import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors as themeColors } from '@/styles/theme';
import { Text, Button, Card } from '@/components/ui';

export default function DpdpScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            DATA PRIVACY & DISCLOSURE POLICY
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            COMPLIANCE WITH DATA PROTECTION REGULATIONS
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            1. DATA COLLECTION PRACTICES
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            We collect only the minimum personal data necessary to provide our heavy equipment marketplace services. Data is collected directly from users and through transaction records.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            2. PURPOSE OF PROCESSING
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            Your personal data is processed solely for the following purposes:
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            • Executing equipment buying/selling transactions
            • Verifying user identity and business credentials
            • Processing payments and financial settlements
            • Communicating transaction-related information
            • Complying with legal and regulatory requirements
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            3. DATA SHARING DISCLOSURES
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            We disclose personal data only in the following circumstances:
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            • With your explicit consent for specific purposes
            • To facilitate equipment transactions (buyer/seller information shared during deals)
            • To service providers who process payments and perform essential business functions
            • When required by law, court order, or government request
            • To protect our rights, property, or safety, or that of others
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            4. INTERNATIONAL DATA TRANSFERS
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            Data may be transferred to servers located in different jurisdictions. We implement appropriate safeguards including standard contractual clauses approved by relevant authorities.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            5. DATA SUBJECT RIGHTS
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            Under applicable data protection laws, you have the right to:
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            • Request access to your personal data
            • Request correction of inaccurate data
            • Request deletion of your data (subject to legal obligations)
            • Object to processing for direct marketing
            • Withdraw consent at any time
            • Lodge a complaint with a supervisory authority
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            6. DATA SECURITY
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            We implement comprehensive security measures including encryption in transit and at rest, secure authentication, access controls, and regular security assessments.
          </Text>

          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            7. DATA RETENTION
          </Text>
          <Text variant="body" color="foreground" style={styles.paragraph}>
            Personal data is retained for the minimum period necessary to fulfill the purposes outlined above and comply with legal requirements. Transaction records are maintained for financial compliance.
          </Text>

          <Button variant="outline" style={styles.contactBtn}>
            CONTACT DATA PROTECTION OFFICER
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