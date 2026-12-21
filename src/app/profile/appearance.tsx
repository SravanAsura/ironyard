// ============================================
// IRONYARD - Appearance Settings
// ============================================

import React from 'react';
import { View, StyleSheet, Pressable, ScrollView, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { colors as themeColors } from '@/styles/theme';
import { Text, Card, Button, Ionicons } from '@/components/ui';

type ThemeOption = 'light' | 'dark' | 'system';

export default function AppearanceScreen() {
  const router = useRouter();
  const [selectedTheme, setSelectedTheme] = React.useState<ThemeOption>('system');

  const themeOptions = [
    { id: 'light', label: 'Light', description: 'Bright background' },
    { id: 'dark', label: 'Dark', description: 'Dark mode' },
    { id: 'system', label: 'System', description: 'Follow device setting' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            APPEARANCE
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            CUSTOMIZE YOUR VIEW
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            THEME
          </Text>

          {themeOptions.map((option) => (
            <Pressable
              key={option.id}
              style={[
                styles.optionRow,
                selectedTheme === option.id && styles.optionSelected,
              ]}
              onPress={() => setSelectedTheme(option.id as ThemeOption)}
            >
              <View style={styles.optionLeft}>
                <Ionicons
                  name={
                    option.id === 'light'
                      ? 'sunny-outline'
                      : option.id === 'dark'
                      ? 'moon-outline'
                      : 'phone-portrait-outline'
                  }
                  size={24}
                  color={themeColors.primary}
                />
                <View style={{ marginLeft: 12 }}>
                  <Text variant="body" color="foreground">{option.label}</Text>
                  <Text variant="caption" color="muted">{option.description}</Text>
                </View>
              </View>
              {selectedTheme === option.id && (
                <Ionicons name="checkmark" size={24} color={themeColors.primary} />
              )}
            </Pressable>
          ))}
        </Card>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            FONT SIZE
          </Text>

          <View style={styles.settingRow}>
            <Text variant="body" color="foreground">Large Text</Text>
            <Switch
              value={false}
              onValueChange={() => {}}
              trackColor={{ false: themeColors.border, true: themeColors.primary }}
            />
          </View>
        </Card>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            DISPLAY
          </Text>

          <SettingRow
            icon="contrast-outline"
            title="High Contrast"
            subtitle=""
            value={false}
            onValueChange={() => {}}
          />

          <View style={styles.divider} />

          <SettingRow
            icon="text-outline"
            title="Reduced Motion"
            subtitle=""
            value={false}
            onValueChange={() => {}}
          />
        </Card>

        <Button variant="outline" onPress={() => router.back()} style={styles.backBtn}>
          BACK TO SETTINGS
        </Button>
      </ScrollView>
    </View>
  );
}

const SettingRow = ({ icon, title, subtitle, value, onValueChange }: {
  icon: string;
  title: string;
  subtitle: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) => {
  return (
    <Pressable style={styles.settingRow} onPress={() => onValueChange(!value)}>
      <View style={styles.settingLeft}>
        <Ionicons name={icon as any} size={20} color={themeColors.primary} />
        <View style={{ marginLeft: 12 }}>
          <Text variant="mono" color="foreground" style={{ fontFamily: 'JetBrainsMono-Medium' }}>
            {title}
          </Text>
          {subtitle ? (
            <Text variant="caption" color="muted">
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: themeColors.border, true: themeColors.primary }}
      />
    </Pressable>
  );
};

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
    padding: 12,
  },
  sectionTitle: {
    marginBottom: 12,
    letterSpacing: 1,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  optionSelected: {
    backgroundColor: '#FFFEFB',
    borderColor: '#C65D3A',
    borderWidth: 1,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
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