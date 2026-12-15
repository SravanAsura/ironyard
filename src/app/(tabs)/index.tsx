// IRONYARD - Home: exact replica of mockups/option-d-warm-fleet.html

import React from 'react';
import { View, ScrollView, StyleSheet, Pressable, RefreshControl, TextInput, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text } from '@/components/ui';
import { useVehicleStore, useAuthStore } from '@/store';
import { Vehicle } from '@/types';

const TYPE_CHIPS: { key: string; label: string; types?: string[] }[] = [
  { key: 'all', label: 'All' },
  { key: 'jcb', label: 'JCB / Backhoes', types: ['jcb'] },
  { key: 'excav', label: 'Excavators', types: ['excavator'] },
  { key: 'crane', label: 'Cranes', types: ['crane'] },
  { key: 'tipper', label: 'Tippers', types: ['tipper', 'lorry'] },
  { key: 'tractor', label: 'Tractors', types: ['tractor'] },
];

const TYPE_EMOJI: Record<string, string> = {
  jcb: '⛏', excavator: '⛏', crane: '⏫', tipper: '⤴', lorry: '⤴',
  tractor: '🚜', piling_rig: '⚙', concrete_pump: '⚙',
};

const TYPE_IMG_BG: Record<string, string[]> = {
  excavator: ['#FCEFE6', '#F0F4E8'], jcb: ['#FCEFE6', '#F0F4E8'],
  crane: ['#F0F4E8', '#E8F0FE'], tipper: ['#FFF3E8', '#FCEFE6'],
  lorry: ['#FFF3E8', '#FCEFE6'], tractor: ['#F5F0EB', '#F0F4E8'],
  piling_rig: ['#F5F0EB', '#F0F4E8'], concrete_pump: ['#F0F4E8', '#E8F0FE'],
};

export default function HomeScreen() {
  const router = useRouter();
  const { colors, spacing, typography, radius, shadows } = useTheme();
  const { vehicles, setFilters, clearFilters } = useVehicleStore();
  const { user } = useAuthStore();

  const [refreshing, setRefreshing] = React.useState(false);
  const [searchTab, setSearchTab] = React.useState('rent');
  const [chip, setChip] = React.useState('all');
  const [query, setQuery] = React.useState('');
  const [maxRate, setMaxRate] = React.useState('');

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const chipTypes = TYPE_CHIPS.find((c) => c.key === chip)?.types;
  const shown = vehicles
    .filter((v) => !chipTypes || chipTypes.includes(v.type))
    .filter((v) => !query.trim() || v.model.toLowerCase().includes(query.trim().toLowerCase()));

  const handleSearch = () => {
    clearFilters();
    const t = TYPE_CHIPS.find((c) => c.key === chip)?.types;
    setFilters({
      ...(t ? { type: t as never } : {}),
      ...(maxRate ? { maxRate: Number(maxRate) } : {}),
    });
    router.push('/fleet');
  };

  const isWeb = Platform.OS === 'web';

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={[colors.primary]} />}
      contentContainerStyle={styles.content}
    >
      {/* Top bar */}
      <View style={[styles.top, { backgroundColor: colors.bg, borderBottomColor: colors.border }]}>
        <View style={styles.brand}>
          <View style={[styles.brandMark, { backgroundColor: colors.primary }]}>
            <Text style={{ fontSize: 18 }}>🏗</Text>
          </View>
          <Text style={[typography.headline, { fontSize: 20, letterSpacing: -0.4, color: colors.foreground }]}>IRONYARD</Text>
        </View>
        {isWeb && (
          <View style={styles.nav}>
            {['Fleet', 'Sites', 'Projects', 'Support'].map((item) => (
              <Pressable
                key={item}
                onPress={() => router.push(item === 'Fleet' ? '/fleet' : item === 'Sites' ? '/sites' : '/profile')}
                style={styles.navLink}
              >
                <Text style={[typography.bodySmall, { fontWeight: '600', color: colors.mutedForeground }]}>{item}</Text>
              </Pressable>
            ))}
          </View>
        )}
        <View style={styles.actions}>
          {user ? (
            <Pressable onPress={() => router.push('/profile')} style={styles.avatarWrap}>
              <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                <Text style={{ color: colors.primaryForeground, fontWeight: '700', fontSize: 14 }}>
                  {user.name.charAt(0).toUpperCase()}
                </Text>
              </View>
            </Pressable>
          ) : (
            <Pressable onPress={() => router.push('/auth')} style={[styles.btnOutline, { borderColor: colors.border }]}>
              <Text style={[typography.bodySmall, { fontWeight: '600', color: colors.foreground }]}>Login</Text>
            </Pressable>
          )}
          <Pressable
            onPress={() => router.push('/booking/new')}
            style={[styles.btnPrimary, { backgroundColor: colors.primary, shadowColor: colors.primary }]}
          >
            <Text style={[typography.bodySmall, { fontWeight: '700', color: colors.primaryForeground }]}>Get Quote</Text>
          </Pressable>
        </View>
      </View>

      {/* Hero */}
      <View style={[styles.hero, { maxWidth: isWeb ? 1100 : '100%' }]}>
        <View style={[styles.tag, { backgroundColor: colors.cautionBg, borderColor: colors.primary }]}>
          <View style={[styles.tagInner, { backgroundColor: colors.primary }]}>
            <Text style={{ fontSize: 11, fontWeight: '700', color: colors.primaryForeground }}>Trusted by 400+ contractors</Text>
          </View>
          <Text style={{ fontSize: 13, fontWeight: '700', color: colors.primary }}>Fleet Marketplace</Text>
        </View>
        <Text style={[styles.h1, { color: colors.foreground }]}>
          Heavy equipment that <Text style={{ color: colors.primary, fontSize: 40, lineHeight: 46, fontWeight: '800', fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: -1 }}>works as hard as you do</Text>
        </Text>
        <Text style={[styles.lead, { color: colors.mutedForeground }]}>
          Verified machines. Certified operators. Transparent pricing. Book in minutes, not days.
        </Text>
        <View style={styles.cta}>
          <Pressable
            onPress={() => router.push('/fleet')}
            style={[styles.btnLg, { backgroundColor: colors.foreground, borderColor: colors.foreground }]}
          >
            <Text style={{ fontWeight: '700', fontSize: 15, color: colors.bg }}>Browse fleet →</Text>
          </Pressable>
          <Pressable
            onPress={() => router.push('/booking/new')}
            style={[styles.btnLg, { backgroundColor: 'transparent', borderColor: colors.border }]}
          >
            <Text style={{ fontWeight: '700', fontSize: 15, color: colors.foreground }}>How it works</Text>
          </Pressable>
        </View>
      </View>

      {/* Trust strip */}
      <View style={[styles.trust, { maxWidth: isWeb ? 1100 : '100%' }]}>
        <TrustItem icon="🛡" iconBg={colors.cautionBg} iconColor={colors.primary} label="Verified machines" val="2,400+" colors={colors} />
        <TrustItem icon="⏱" iconBg={colors.successBg} iconColor={colors.success} label="Avg. response" val="< 2 hrs" colors={colors} />
        <TrustItem icon="💰" iconBg="#E8F0FE" iconColor="#1A6BFF" label="No hidden fees" val="Ever" colors={colors} />
        <TrustItem icon="👷" iconBg={colors.cautionBg} iconColor={colors.primary} label="Certified operators" val="Included" colors={colors} />
      </View>

      {/* Search card */}
      <View style={[styles.searchBox, { maxWidth: isWeb ? 1100 : '100%' }]}>
        <View style={[styles.searchCard, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
          <View style={[styles.searchTabs, { backgroundColor: colors.bg, borderBottomColor: colors.border }]}>
            {[
              { key: 'rent', label: 'Rent' },
              { key: 'buy', label: 'Buy' },
              { key: 'hire', label: 'Hire operator' },
            ].map((t) => (
              <Pressable key={t.key} onPress={() => setSearchTab(t.key)} style={[styles.searchTab, searchTab === t.key && { backgroundColor: colors.bgCard }]}>
                <Text style={[typography.bodySmall, { fontWeight: '700', color: searchTab === t.key ? colors.primary : colors.mutedForeground }]}>
                  {t.label}
                </Text>
                {searchTab === t.key && <View style={[styles.tabBar, { backgroundColor: colors.primary }]} />}
              </Pressable>
            ))}
          </View>
          <View style={styles.searchBody}>
            <View style={styles.searchGrid}>
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>WHAT DO YOU NEED?</Text>
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  placeholder="e.g. JCB 3DX, 20t excavator, crane..."
                  placeholderTextColor={colors.mutedForeground}
                  style={[styles.input, { borderColor: colors.border, backgroundColor: colors.bgCard, color: colors.foreground }]}
                />
              </View>
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>CAPACITY</Text>
                <View style={[styles.input, styles.inputStatic, { borderColor: colors.border, backgroundColor: colors.bgCard }]}>
                  <Text style={{ fontSize: 15, color: colors.foreground }}>Any</Text>
                </View>
              </View>
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>LOCATION</Text>
                <View style={[styles.input, styles.inputStatic, { borderColor: colors.border, backgroundColor: colors.bgCard }]}>
                  <Text style={{ fontSize: 15, color: colors.foreground }}>All sites</Text>
                </View>
              </View>
              <View style={styles.field}>
                <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>MAX RATE/DAY</Text>
                <TextInput
                  value={maxRate}
                  onChangeText={setMaxRate}
                  placeholder="₹"
                  keyboardType="number-pad"
                  placeholderTextColor={colors.mutedForeground}
                  style={[styles.input, { borderColor: colors.border, backgroundColor: colors.bgCard, color: colors.foreground }]}
                />
              </View>
              <Pressable onPress={handleSearch} style={[styles.btnSearch, { backgroundColor: colors.foreground }]}>
                <Text style={{ color: colors.bg, fontWeight: '700', fontSize: 15 }}>Search</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>

      {/* Fleet section */}
      <View style={[styles.fleetSection, { maxWidth: isWeb ? 1100 : '100%' }]}>
        <View style={styles.secHead}>
          <Text style={[typography.headline, { fontSize: 28, color: colors.foreground }]}>Available near you</Text>
          <View style={styles.chips}>
            {TYPE_CHIPS.map((c) => (
              <Pressable
                key={c.key}
                onPress={() => setChip(c.key)}
                style={[
                  styles.chip,
                  { borderColor: chip === c.key ? colors.primary : colors.border, backgroundColor: chip === c.key ? colors.cautionBg : colors.bgCard },
                ]}
              >
                <Text style={{ fontSize: 13, fontWeight: '600', color: chip === c.key ? colors.primary : colors.mutedForeground }}>{c.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View style={styles.fleetGrid}>
          {shown.map((v) => (
            <FleetCard key={v.id} vehicle={v} onPress={() => router.push(`/fleet/${v.id}`)} colors={colors} />
          ))}
        </View>
      </View>

      {/* CTA section */}
      <View style={[styles.ctaSection, { maxWidth: isWeb ? 1100 : '100%' }]}>
        <View style={[styles.ctaCard, { backgroundColor: colors.foreground }]}>
          <Text style={[typography.headline, { fontSize: 32, color: colors.bg, marginBottom: 12 }]}>Need something specific?</Text>
          <Text style={[styles.ctaLead, { color: 'rgba(253,248,243,0.7)' }]}>
            Describe your project and we&apos;ll match you with the right machine and operator within 2 hours.
          </Text>
          <Pressable
            onPress={() => router.push('/booking/new')}
            style={[styles.btnLg, { backgroundColor: colors.primary, borderColor: colors.primary }]}
          >
            <Text style={{ fontWeight: '700', fontSize: 15, color: colors.primaryForeground }}>Post a requirement →</Text>
          </Pressable>
        </View>
      </View>

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <Text style={{ fontSize: 10, letterSpacing: 1, color: colors.mutedForeground }}>IRONYARD v1.0.0 — BUILT FOR HEAVY INDUSTRY</Text>
        <Text style={{ fontSize: 10, letterSpacing: 1, color: colors.mutedForeground }}>SECURE • ESCROW • COMPLIANT</Text>
      </View>
    </ScrollView>
  );
}

const TrustItem = ({ icon, iconBg, iconColor, label, val, colors }: {
  icon: string; iconBg: string; iconColor: string; label: string; val: string; colors: ReturnType<typeof useTheme>['colors'];
}) => (
  <View style={styles.trustItem}>
    <View style={[styles.trustIcon, { backgroundColor: iconBg }]}>
      <Text style={{ fontSize: 20, color: iconColor }}>{icon}</Text>
    </View>
    <View>
      <Text style={{ fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.6, color: colors.mutedForeground }}>{label}</Text>
      <Text style={{ fontSize: 18, fontWeight: '800', color: colors.foreground, lineHeight: 22 }}>{val}</Text>
    </View>
  </View>
);

const FleetCard = ({ vehicle: v, onPress, colors }: { vehicle: Vehicle; onPress: () => void; colors: ReturnType<typeof useTheme>['colors'] }) => {
  const badge =
    v.status === 'available'
      ? { label: 'Available now', bg: colors.successBg, fg: colors.success, border: colors.success }
      : v.status === 'busy'
        ? { label: 'Booked', bg: colors.foreground, fg: colors.bg, border: colors.foreground }
        : { label: 'Limited', bg: colors.cautionBg, fg: colors.primary, border: colors.primary };
  const dayRate = v.ratePerHour * 8;
  const bg = TYPE_IMG_BG[v.type] || ['#FCEFE6', '#F0F4E8'];

  return (
    <Pressable onPress={onPress} style={[styles.fleetCard, { backgroundColor: colors.bgCard, borderColor: colors.border }]}>
      <View style={[styles.fleetImg, { backgroundColor: bg[0] }]}>
        <Text style={{ fontSize: 48 }}>{TYPE_EMOJI[v.type] || '⚙'}</Text>
      </View>
      <View style={styles.fleetInfo}>
        <View style={styles.fleetHeader}>
          <Text style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 17, fontWeight: '700', color: colors.foreground, flex: 1 }}>
            {v.model}
          </Text>
          <View style={[styles.badge, { backgroundColor: badge.bg, borderColor: badge.border }]}>
            <Text style={{ fontSize: 11, fontWeight: '700', color: badge.fg }}>{badge.label}</Text>
          </View>
        </View>
        <View style={styles.specs}>
          {!!v.capacity && <Text style={styles.specText}>{v.capacity}t</Text>}
          <Text style={styles.specText}>{v.spec}</Text>
          {!!v.specs?.engineHP && <Text style={styles.specText}>{v.specs.engineHP}hp</Text>}
        </View>
        <Text style={{ fontSize: 13, color: colors.mutedForeground, marginBottom: 16 }}>📍 {v.ownerName || 'IronYard verified'} depot</Text>
        <View style={[styles.fleetFooter, { borderTopColor: colors.border }]}>
          <Text style={{ fontSize: 20, fontWeight: '800', color: colors.foreground }}>
            ₹{dayRate.toLocaleString('en-IN')}
            <Text style={{ fontSize: 13, fontWeight: '500', color: colors.mutedForeground }}>/day</Text>
          </Text>
          <Pressable
            onPress={onPress}
            style={[styles.btnCard, { backgroundColor: v.status === 'available' ? colors.foreground : 'transparent', borderColor: v.status === 'available' ? colors.foreground : colors.border }]}
          >
            <Text style={{ fontWeight: '700', fontSize: 13, color: v.status === 'available' ? colors.bg : colors.foreground }}>
              {v.status === 'available' ? 'Book now' : 'Details'}
            </Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDF8F3' },
  content: { paddingBottom: 100 },
  // top bar
  top: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 24, paddingVertical: 14, borderBottomWidth: 1, flexWrap: 'nowrap', gap: 8,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 },
  brandMark: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  nav: { flexDirection: 'row', gap: 0, marginHorizontal: 4 },
  navLink: { paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10 },
  actions: { flexDirection: 'row', gap: 8, alignItems: 'center', flexShrink: 0 },
  btnOutline: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10, borderWidth: 1, backgroundColor: 'transparent' },
  btnPrimary: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 10, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 8, elevation: 4 },
  avatarWrap: {},
  avatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  // hero
  hero: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 40, alignSelf: 'stretch', width: '100%' },
  tag: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderRadius: 999, padding: 4, paddingRight: 20 },
  tagInner: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  h1: { fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 40, lineHeight: 46, fontWeight: '800', letterSpacing: -1, marginVertical: 16, maxWidth: 760 },
  lead: { fontSize: 18, lineHeight: 28, maxWidth: 520 },
  cta: { flexDirection: 'row', gap: 16, marginTop: 28, flexWrap: 'wrap' },
  btnLg: { paddingHorizontal: 32, paddingVertical: 16, borderRadius: 12, borderWidth: 1 },
  // trust
  trust: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, justifyContent: 'center', paddingHorizontal: 24, marginBottom: 40, alignSelf: 'stretch', width: '100%' },
  trustItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 16, paddingHorizontal: 24,
    backgroundColor: '#FFFEFB', borderWidth: 1, borderColor: '#E8DFD6', borderRadius: 12, flex: 1, minWidth: 220,
  },
  trustIcon: { width: 44, height: 44, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  // search
  searchBox: { paddingHorizontal: 24, marginBottom: 48, alignSelf: 'stretch', width: '100%' },
  searchCard: { borderWidth: 1, borderRadius: 16, overflow: 'hidden' },
  searchTabs: { flexDirection: 'row', borderBottomWidth: 1 },
  searchTab: { flex: 1, paddingVertical: 16, alignItems: 'center' },
  tabBar: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, borderTopLeftRadius: 3, borderTopRightRadius: 3 },
  searchBody: { padding: 24 },
  searchGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, alignItems: 'flex-end' },
  field: { flex: 1, minWidth: 180, gap: 8 },
  fieldLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6 },
  input: { paddingVertical: 14, paddingHorizontal: 16, borderWidth: 1, borderRadius: 10, fontSize: 15 },
  inputStatic: { justifyContent: 'center' },
  btnSearch: { paddingVertical: 14, paddingHorizontal: 28, borderRadius: 10 },
  // fleet
  fleetSection: { paddingHorizontal: 24, marginBottom: 64, alignSelf: 'stretch', width: '100%' },
  secHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 16 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, borderWidth: 1 },
  fleetGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
  fleetCard: {
    width: '100%', maxWidth: 360, flex: 1, flexGrow: 1, minWidth: 260, borderWidth: 1, borderRadius: 16, overflow: 'hidden',
  },
  fleetImg: { aspectRatio: 16 / 9, alignItems: 'center', justifyContent: 'center' },
  fleetInfo: { padding: 20 },
  fleetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10, gap: 8 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, borderWidth: 1 },
  specs: { flexDirection: 'row', gap: 14, flexWrap: 'wrap', marginBottom: 14 },
  specText: { fontSize: 13, color: '#8B7D72', fontWeight: '500' },
  fleetFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, borderTopWidth: 1 },
  btnCard: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10, borderWidth: 1 },
  // cta
  ctaSection: { paddingHorizontal: 24, alignSelf: 'stretch', width: '100%' },
  ctaCard: { borderRadius: 16, paddingVertical: 60, paddingHorizontal: 40, alignItems: 'center' },
  ctaLead: { fontSize: 18, lineHeight: 28, textAlign: 'center', maxWidth: 500, marginBottom: 28 },
  footer: { alignItems: 'center', gap: 4, paddingVertical: 24, borderTopWidth: 1, marginTop: 48 },
});
