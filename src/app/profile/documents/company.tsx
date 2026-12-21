// ============================================
// IRONYARD - Company Registration Document
// ============================================

import React from 'react';
import { View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Ionicons } from '@/components/ui';

export default function CompanyDocumentScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const [hasCompanyReg, setHasCompanyReg] = React.useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            COMPANY REGISTRATION
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            BUSINESS VERIFICATION
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          {hasCompanyReg ? (
            <View style={styles.documentView}>
              <View style={styles.documentCard}>
                <Ionicons name="business-outline" size={48} color={colors.primary} />
                <Text variant="body" color="foreground" style={styles.docTitle}>
                  Company Registration
                </Text>
                <Text variant="caption" color="muted" style={styles.docInfo}>
                  Company Name: John Doe Industries Ltd.
                </Text>
                <Text variant="caption" color="muted" style={styles.docInfo}>
                  Registration No: 123456789
                </Text>
                <Text variant="caption" color="muted" style={styles.docInfo}>
                  Status: ACTIVE
                </Text>
                <Text variant="caption" color="muted" style={styles.docInfo}>
                  Reg. Date: Jan 15, 2020
                </Text>
                <Pressable style={styles.downloadBtn}>
                  <Ionicons name="download-outline" size={20} color={colors.primary} />
                  <Text variant="caption" color="foreground" style={{ marginLeft: 8 }}>
                    DOWNLOAD
                  </Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <View style={styles.uploadView}>
              <Ionicons name="cube-outline" size={64} color={colors.muted} />
              <Text variant="h3" color="foreground" style={styles.uploadTitle}>
                No Company Registration
              </Text>
              <Text variant="caption" color="muted" style={styles.uploadDesc}>
                Upload company registration certificate for business verification
              </Text>
              <Button variant="outline" style={styles.uploadBtn}>
                UPLOAD COMPANY REGISTRATION
              </Button>
            </View>
          )}
        </Card>

        <Button variant="outline" onPress={() => router.back()} style={styles.backBtn}>
          BACK TO DOCUMENTS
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
  documentView: {
    alignItems: 'center',
  },
  documentCard: {
    backgroundColor: '#FFFEFB',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8DFD6',
    maxWidth: 400,
    width: '100%',
  },
  docTitle: {
    marginTop: 12,
    marginBottom: 16,
  },
  docInfo: {
    marginBottom: 8,
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    padding: 8,
  },
  uploadView: {
    alignItems: 'center',
    padding: 24,
  },
  uploadTitle: {
    marginTop: 16,
    marginBottom: 8,
  },
  uploadDesc: {
    textAlign: 'center',
    marginBottom: 16,
  },
  uploadBtn: {
    marginTop: 8,
  },
  backBtn: {
    marginBottom: 40,
  },
});