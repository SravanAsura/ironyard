// ============================================
// IRONYARD - Language Settings
// ============================================

import React from 'react';
import { View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Ionicons } from '@/components/ui';

type LanguageOption = { code: string; name: string; native: string };

export default function LanguageScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const [selectedLanguage, setSelectedLanguage] = React.useState('en');

  const languages: LanguageOption[] = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'es', name: 'Spanish', native: 'Español' },
    { code: 'fr', name: 'French', native: 'Français' },
    { code: 'de', name: 'German', native: 'Deutsch' },
    { code: 'zh', name: 'Chinese', native: '中文' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            LANGUAGE
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            CHOOSE YOUR PREFERRED LANGUAGE
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            INTERFACE LANGUAGE
          </Text>

          {languages.map((lang) => (
            <Pressable
              key={lang.code}
              style={[
                styles.languageRow,
                selectedLanguage === lang.code && styles.languageSelected,
              ]}
              onPress={() => setSelectedLanguage(lang.code)}
            >
              <View style={styles.languageInfo}>
                <Text variant="body" color="foreground">{lang.name}</Text>
                <Text variant="caption" color="muted">{lang.native}</Text>
              </View>
              {selectedLanguage === lang.code && (
                <Ionicons name="checkmark" size={24} color={colors.primary} />
              )}
            </Pressable>
          ))}
        </Card>

        <Button variant="outline" style={styles.downloadBtn}>
          DOWNLOAD TRANSLATIONS
        </Button>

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
  languageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8DFD6',
  },
  languageSelected: {
    backgroundColor: '#FFFEFB',
  },
  languageInfo: {
    flex: 1,
  },
  downloadBtn: {
    marginBottom: 16,
  },
  backBtn: {
    marginTop: 8,
    marginBottom: 40,
  },
});