// ============================================
// IRONYARD - Edit Profile (Warm Fleet)
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Input } from '@/components/ui';
import { useAuthStore } from '@/store';
import { colors as themeColors } from '@/styles/theme';

export default function EditProfileScreen() {
  const router = useRouter();
  const { spacing } = useTheme();
  const { user, updateUser } = useAuthStore();

  const [name, setName] = React.useState(user?.name ?? '');
  const [phone, setPhone] = React.useState(user?.phone ?? '');
  const [email, setEmail] = React.useState(user?.email ?? '');
  const [saving, setSaving] = React.useState(false);

  if (!user) {
    return (
      <View style={styles.container}>
        <View style={styles.content}>
          <Card variant="outlined" style={styles.card}>
            <Text variant="h3" weight="bold" color="foreground">
              NOT SIGNED IN
            </Text>
            <Text variant="caption" color="muted" style={styles.helpText}>
              Sign in to edit your profile.
            </Text>
            <Button variant="primary" onPress={() => router.replace('/auth')}>
              GO TO SIGN IN
            </Button>
          </Card>
        </View>
      </View>
    );
  }

  const handleSave = () => {
    if (!name.trim() || !phone.trim()) {
      return;
    }
    setSaving(true);
    updateUser({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      updatedAt: new Date().toISOString(),
    });
    setSaving(false);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            EDIT PROFILE
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            UPDATE YOUR ACCOUNT DETAILS
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            PERSONAL DETAILS
          </Text>
          <View style={styles.fieldGroup}>
            <Input
              label="FULL NAME"
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              autoCapitalize="words"
            />
            <Input
              label="PHONE NUMBER"
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter phone number"
              keyboardType="phone-pad"
            />
            <Input
              label="EMAIL (OPTIONAL)"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter email address"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </Card>

        <Card variant="elevated" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            ACCOUNT
          </Text>
          <View style={styles.infoRow}>
            <Text variant="caption" color="muted">ROLE</Text>
            <Text variant="mono" weight="semibold" color="foreground">{user.role.toUpperCase()}</Text>
          </View>
          <View style={[styles.infoRow, styles.infoRowLast]}>
            <Text variant="caption" color="muted">MEMBER SINCE</Text>
            <Text variant="mono" weight="semibold" color="foreground">
              {new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
            </Text>
          </View>
          <Text variant="caption" color="muted" style={styles.helpText}>
            Role and verification status are managed by the IronYard team.
          </Text>
        </Card>

        <View style={styles.actions}>
          <Button variant="outline" onPress={() => router.back()} style={styles.actionBtn}>
            CANCEL
          </Button>
          <Button
            variant="primary"
            onPress={handleSave}
            loading={saving}
            disabled={!name.trim() || !phone.trim()}
            style={styles.actionBtn}
          >
            SAVE CHANGES
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: themeColors.border,
  },
  infoRowLast: {
    borderBottomWidth: 0,
  },
  helpText: {
    marginTop: 12,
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
