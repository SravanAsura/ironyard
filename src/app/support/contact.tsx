// ============================================
// IRONYARD - Contact Support
// ============================================

import React from 'react';
import { View, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Text, Card, Button, Input } from '@/components/ui';
import { Ionicons } from '@expo/vector-icons';
import { colors as themeColors } from '@/styles/theme';

type ContactMethod = {
  id: string;
  type: string;
  value: string;
  icon: string;
};

export default function ContactScreen() {
  const router = useRouter();

  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');

  const contactMethods: ContactMethod[] = [
    { id: 'email', type: 'Email', value: 'support@ironyard.com', icon: 'mail-outline' },
    { id: 'phone', type: 'Phone', value: '+1 (555) 123-4567', icon: 'call-outline' },
    { id: 'chat', type: 'Live Chat', value: 'Available 24/7', icon: 'chatbubble-outline' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            CONTACT US
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            WE'RE HERE TO HELP
          </Text>
        </View>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            CONTACT METHODS
          </Text>

          {contactMethods.map((method) => (
            <Pressable key={method.id} style={styles.contactRow}>
              <Ionicons name={method.icon as any} size={24} color={themeColors.primary} />
              <View style={styles.contactInfo}>
                <Text variant="body" color="foreground">{method.type}</Text>
                <Text variant="caption" color="muted">{method.value}</Text>
              </View>
              <Ionicons name="copy-outline" size={20} color={themeColors.muted} />
            </Pressable>
          ))}
        </Card>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            SEND A MESSAGE
          </Text>

          <View style={styles.fieldGroup}>
            <Input
              label="NAME"
              value={name}
              onChangeText={setName}
              placeholder="Your full name"
              autoCapitalize="words"
            />
            <Input
              label="EMAIL"
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <View style={styles.fieldGroup}>
              <Text variant="body" color="foreground" style={styles.inputLabel}> MESSAGE </Text>
              <TextInput
                style={styles.input}
                placeholder="How can we help you?"
                value={message}
                onChangeText={setMessage}
                placeholderTextColor={themeColors.muted}
                multiline
                numberOfLines={6}
              />
            </View>
          </View>

          <Button variant="outline" style={styles.sendBtn}>
            SEND MESSAGE
          </Button>
        </Card>

        <Button variant="outline" onPress={() => router.back()} style={styles.backBtn}>
          BACK TO HELP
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
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: themeColors.border,
  },
  contactInfo: {
    flex: 1,
    marginLeft: 12,
  },
  inputLabel: {
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: themeColors.border,
    borderRadius: 8,
    padding: 12,
    backgroundColor: themeColors.bgCard,
    color: themeColors.foreground,
    fontSize: 16,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  sendBtn: {
    marginTop: 8,
  },
  backBtn: {
    marginBottom: 40,
  },
});