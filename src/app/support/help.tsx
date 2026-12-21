// ============================================
// IRONYARD - Help Center
// ============================================

import React from 'react';
import { View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Button, Ionicons } from '@/components/ui';

type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category: string;
};

export default function HelpScreen() {
  const router = useRouter();
  const { colors, spacing, typography } = useTheme();
  const [openFAQ, setOpenFAQ] = React.useState<string | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');

  const faqs: FAQItem[] = [
    {
      id: '1',
      question: 'How do I list my vehicle?',
      answer: 'Go to the Fleet section and click "Add Vehicle". Fill in all details and submit for review.',
      category: 'Fleet',
    },
    {
      id: '2',
      question: 'How do I book a vehicle?',
      answer: 'Browse available vehicles in the Marketplace, select one, and follow the booking steps.',
      category: 'Bookings',
    },
    {
      id: '3',
      question: 'What is the cancellation policy?',
      answer: 'You can cancel bookings up to 24 hours before the scheduled start time for a full refund.',
      category: 'Bookings',
    },
    {
      id: '4',
      question: 'How long does vehicle verification take?',
      answer: 'Vehicle verification typically takes 24-48 hours during business days.',
      category: 'Fleet',
    },
    {
      id: '5',
      question: 'How do I get paid?',
      answer: 'Payments are processed automatically after each completed booking. Check your payout settings.',
      category: 'Payments',
    },
  ];

  const categories = ['All', 'Fleet', 'Bookings', 'Payments', 'Documents'];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredFAQs = faqs.filter((faq) =>
    selectedCategory === 'All' || faq.category === selectedCategory
  );

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text variant="h1" weight="bold" color="foreground">
            HELP CENTER
          </Text>
          <Text variant="caption" color="muted" style={styles.headerSubtitle}>
            FREQUENTLY ASKED QUESTIONS
          </Text>
        </View>

        <Card variant="outlined" style={styles.searchCard}>
          <View style={styles.searchRow}>
            <Ionicons name="search-outline" size={20} color={colors.muted} />
            <Text variant="body" color="foreground" style={styles.searchText}>
              Search questions or browse by category
            </Text>
          </View>
        </Card>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            CATEGORIES
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.categoryRow}>
              {categories.map((category) => (
                <Pressable
                  key={category}
                  style={[
                    styles.categoryChip,
                    selectedCategory === category && styles.categorySelected,
                  ]}
                  onPress={() => setSelectedCategory(category)}
                >
                  <Text
                    variant="caption"
                    color={selectedCategory === category ? 'foreground' : 'muted'}
                    weight={selectedCategory === category ? 'medium' : 'regular'}
                  >
                    {category}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </Card>

        <Card variant="outlined" style={styles.card}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            QUESTIONS
          </Text>

          {filteredFAQs.map((faq) => (
            <Pressable
              key={faq.id}
              style={styles.faqItem}
              onPress={() => setOpenFAQ(openFAQ === faq.id ? null : faq.id)}
            >
              <View style={styles.faqHeader}>
                <Text variant="body" color="foreground">{faq.question}</Text>
                <Ionicons
                  name={openFAQ === faq.id ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={colors.primary}
                />
              </View>
              {openFAQ === faq.id && (
                <Text variant="caption" color="muted" style={styles.faqAnswer}>
                  {faq.answer}
                </Text>
              )}
            </Pressable>
          ))}
        </Card>

        <Button variant="outline" style={styles.contactBtn}>
            CONTACT SUPPORT
        </Button>

        <Button variant="outline" onPress={() => router.back()} style={styles.backBtn}>
          BACK TO SETTINGS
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
  searchCard: {
    marginBottom: 16,
    padding: 12,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchText: {
    marginLeft: 12,
  },
  card: {
    marginBottom: 16,
    padding: 12,
  },
  sectionTitle: {
    marginBottom: 12,
    letterSpacing: 1,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFEFB',
    borderWidth: 1,
    borderColor: '#E8DFD6',
    marginRight: 8,
  },
  categorySelected: {
    backgroundColor: '#C65D3A',
    borderColor: '#C65D3A',
  },
  faqItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8DFD6',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqAnswer: {
    marginTop: 8,
    lineHeight: 20,
  },
  contactBtn: {
    marginBottom: 16,
  },
  backBtn: {
    marginBottom: 40,
  },
});