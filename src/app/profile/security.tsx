// ============================================
// IRONYARD - Security (Warm Fleet)
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Badge, Input } from '@/components/ui';
import { Ionicons } from '@expo/vector-icons';
import { colors as themeColors } from '@/styles/theme';

export default function SecurityScreen() {
  const router = useRouter();
  const { spacing } = useTheme();

  const [biometric, setBiometric] = React.useState(true);
  const [twoFactor, setTwoFactor] = React.useState(false);
  const [currentPassword, setCurrentPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [saving, setSaving] = React.useState(false);

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Missing fields', 'Please fill in all password fields.');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Passwords do not match', 'New password and confirmation must be the same.');
      return;
    }
    if (newPassword.length < 8) {
      Alert.alert('Password too short', 'New password must be at least 8 characters.');
      return;
    }
    setSaving(true);
    // In real app: await authApi.changePassword(...)
    setSaving(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    Alert.alert('Password updated', 'Your password has been changed successfully.');
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            SECURITY
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            PROTECT YOUR ACCOUNT
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            CHANGE PASSWORD
          </Text>
          <View style={styles.fieldGroup}>
            <Input
              label="CURRENT PASSWORD"
              value={currentPassword}
              onChangeText={setCurrentPassword}
              placeholder="Enter current password"
              secureTextEntry
            />
            <Input
              label="NEW PASSWORD"
              value={newPassword}
              onChangeText={setNewPassword}
              placeholder="At least 8 characters"
              secureTextEntry
            />
            <Input
              label="CONFIRM NEW PASSWORD"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Re-enter new password"
              secureTextEntry
            />
          </View>
          <Button
            variant="primary"
            onPress={handleChangePassword}
            loading={saving}
            style={styles.cardAction}
          >
            UPDATE PASSWORD
          </Button>
        </Card>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            SIGN-IN & DEVICES
          </Text>

          <View style={styles.settingRow}>
            <View style={styles.settingIcon}>
              <Ionicons name="finger-print-outline" size={18} color={themeColors.primary} />
            </View>
            <View style={styles.settingInfo}>
              <Text variant="body" weight="medium" color="foreground">Biometric unlock</Text>
              <Text variant="caption" color="muted">Use fingerprint or face ID to open IronYard</Text>
            </View>
            <Switch
              value={biometric}
              onValueChange={setBiometric}
              trackColor={{ false: themeColors.border, true: themeColors.primary }}
            />
          </View>

          <View style={[styles.settingRow, styles.settingRowLast]}>
            <View style={styles.settingIcon}>
              <Ionicons name="shield-checkmark-outline" size={18} color={themeColors.primary} />
            </View>
            <View style={styles.settingInfo}>
              <View style={styles.settingTitleRow}>
                <Text variant="body" weight="medium" color="foreground">Two-factor authentication</Text>
                {twoFactor ? (
                  <Badge variant="success">ON</Badge>
                ) : (
                  <Badge variant="outline">OFF</Badge>
                )}
              </View>
              <Text variant="caption" color="muted">Extra code required at sign-in</Text>
            </View>
            <Switch
              value={twoFactor}
              onValueChange={setTwoFactor}
              trackColor={{ false: themeColors.border, true: themeColors.primary }}
            />
          </View>
        </Card>

        <Card variant="elevated" style={styles.card}>
          <View style={styles.warningRow}>
            <Ionicons name="information-circle-outline" size={20} color={themeColors.primary} />
            <Text variant="caption" color="muted" style={styles.warningText}>
              If you notice sign-ins you don't recognize, change your password immediately and contact support.
            </Text>
          </View>
        </Card>

        <Button variant="outline" onPress={() => router.back()} style={styles.backBtn}>
          BACK TO PROFILE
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
    marginBottom: 12,
    letterSpacing: 1,
  },
  fieldGroup: {
    gap: 4,
  },
  cardAction: {
    marginTop: 16,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: themeColors.border,
  },
  settingRowLast: {
    borderBottomWidth: 0,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: themeColors.bgCard,
    borderWidth: 1,
    borderColor: themeColors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingInfo: {
    flex: 1,
    marginRight: 12,
  },
  settingTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  warningRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  warningText: {
    flex: 1,
  },
  backBtn: {
    marginTop: 8,
    marginBottom: 40,
  },
});
