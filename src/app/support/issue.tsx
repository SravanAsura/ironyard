// ============================================
// IRONYARD - Report Issue
// ============================================

import React from 'react';
import { View, StyleSheet, Pressable, ScrollView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Ionicons, Select } from '@/components/ui';

type IssueType = 'bug' | 'payment' | 'booking' | 'account' | 'other';

export default function IssueScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const [issueType, setIssueType] = React.useState<IssueType>('other');
  const [subject, setSubject] = React.useState('');
  const [description, setDescription] = React.useState('');

  const issueTypes = [
    { id: 'bug' as IssueType, label: 'Bug Report', icon: 'bug-outline' },
    { id: 'payment' as IssueType, label: 'Payment Issue', icon: 'card-outline' },
    { id: 'booking' as IssueType, label: 'Booking Problem', icon: 'calendar-outline' },
    { id: 'account' as IssueType, label: 'Account Issue', icon: 'person-outline' },
    { id: 'other' as IssueType, label: 'Other', icon: 'help-outline' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            REPORT ISSUE
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            HELP US FIX IT
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            ISSUE TYPE
          </Text>

          <View style={styles.typeGrid}>
            {issueTypes.map((type) => (
              <Pressable
                key={type.id}
                style={[
                  styles.typeCard,
                  issueType === type.id && styles.typeSelected,
                ]}
                onPress={() => setIssueType(type.id)}
              >
                <Ionicons
                  name={type.icon as any}
                  size={24}
                  color={issueType === type.id ? '#FFFEFB' : colors.primary}
                />
                <Text
                  variant="caption"
                  color={issueType === type.id ? 'foreground' : 'muted'}
                  style={styles.typeLabel}
                >
                  {type.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </Card>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            ISSUE DETAILS
          </Text>

          <View style={styles.inputGroup}>
            <Text variant="body" color="foreground" style={styles.inputLabel}>
              Subject
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Brief description of the issue"
              value={subject}
              onChangeText={setSubject}
              placeholderTextColor={colors.muted}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text variant="body" color="foreground" style={styles.inputLabel}>
              Description
            </Text>
            <TextInput
              style={[styles.input, styles.inputMultiline]}
              placeholder="Please describe your issue in detail"
              value={description}
              onChangeText={setDescription}
              placeholderTextColor={colors.muted}
              multiline
              numberOfLines={5}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text variant="body" color="foreground" style={styles.inputLabel}>
              Priority
            </Text>
            <View style={styles.priorityRow}>
              <Text variant="caption" color="muted">Low</Text>
              <View style={styles.priorityBar}>
                <View style={styles.priorityFill} />
              </View>
              <Text variant="caption" color="muted">High</Text>
            </View>
          </View>
        </Card>

        <Button variant="outline" style={styles.submitBtn}>
            SUBMIT ISSUE
        </Button>

        <Button variant="outline" onPress={() => router.back()} style={styles.backBtn}>
          BACK TO HELP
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
  sectionTitle: {
    marginBottom: 12,
    letterSpacing: 1,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  typeCard: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#FFFEFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8DFD6',
    minWidth: 120,
    flex: 1,
  },
  typeSelected: {
    backgroundColor: '#C65D3A',
    borderColor: '#C65D3A',
  },
  typeLabel: {
    marginTop: 8,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E8DFD6',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#FFFEFB',
    color: '#2D2623',
    fontSize: 16,
  },
  inputMultiline: {
    textAlignVertical: 'top',
    minHeight: 120,
  },
  priorityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  priorityBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#E8DFD6',
    borderRadius: 4,
    overflow: 'hidden',
  },
  priorityFill: {
    width: 40,
    height: '100%',
    backgroundColor: '#C65D3A',
    borderRadius: 4,
  },
  submitBtn: {
    marginBottom: 16,
  },
  backBtn: {
    marginBottom: 40,
  },
});