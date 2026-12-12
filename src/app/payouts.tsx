// ============================================
// IRONYARD - Payouts Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, FlatList } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Badge, Button, Input, Ionicons } from '@/components/ui';
import { useAuthStore } from '@/store';
import { Payout, PayoutStatus } from '@/types';
import { typography } from '@/styles/theme';

export default function PayoutsScreen() {
  const { colors, spacing } = useTheme();
  const { user } = useAuthStore();

  const [payouts] = React.useState<Payout[]>([
    {
      id: 'PO-20241201-001',
      ownerId: 'owner-1',
      amount: 45000,
      status: 'completed',
      bookings: ['BKG-A1B2C3', 'BKG-D4E5F6'],
      initiatedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      requestedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      processedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
      settledAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      bankAccount: { accountNumber: '****5678', ifsc: 'HDFC0001234', name: 'Rajesh Kumar', accountHolderName: 'Rajesh Kumar', bankName: 'HDFC Bank' },
    },
    {
      id: 'PO-20241201-002',
      ownerId: 'owner-1',
      amount: 32000,
      status: 'processing',
      bookings: ['BKG-G7H8I9'],
      initiatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      requestedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      bankAccount: { accountNumber: '****5678', ifsc: 'HDFC0001234', name: 'Rajesh Kumar', accountHolderName: 'Rajesh Kumar', bankName: 'HDFC Bank' },
    },
    {
      id: 'PO-20241115-001',
      ownerId: 'owner-1',
      amount: 78000,
      status: 'completed',
      bookings: ['BKG-J1K2L3', 'BKG-M4N5O6', 'BKG-P7Q8R9'],
      initiatedAt: new Date(Date.now() - 86400000 * 20).toISOString(),
      requestedAt: new Date(Date.now() - 86400000 * 20).toISOString(),
      processedAt: new Date(Date.now() - 86400000 * 18).toISOString(),
      settledAt: new Date(Date.now() - 86400000 * 17).toISOString(),
      bankAccount: { accountNumber: '****5678', ifsc: 'HDFC0001234', name: 'Rajesh Kumar', accountHolderName: 'Rajesh Kumar', bankName: 'HDFC Bank' },
    },
    {
      id: 'PO-20241101-001',
      ownerId: 'owner-1',
      amount: 25000,
      status: 'failed',
      bookings: ['BKG-S1T2U3'],
      initiatedAt: new Date(Date.now() - 86400000 * 40).toISOString(),
      requestedAt: new Date(Date.now() - 86400000 * 40).toISOString(),
      processedAt: new Date(Date.now() - 86400000 * 38).toISOString(),
      failureReason: 'Incorrect IFSC code',
      bankAccount: { accountNumber: '****5678', ifsc: 'HDFC0001234', name: 'Rajesh Kumar', accountHolderName: 'Rajesh Kumar', bankName: 'HDFC Bank' },
    },
  ]);

  const [showRequestModal, setShowRequestModal] = React.useState(false);
  const [requestAmount, setRequestAmount] = React.useState('');

  const availableBalance = 56000; // Mock available balance

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

  const formatDate = (iso: string) => {
    const date = new Date(iso);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getStatusConfig = (status: PayoutStatus) => {
    const configs: Record<PayoutStatus, { variant: 'success' | 'warning' | 'destructive' | 'info' | 'default'; label: string; icon: string }> = {
      pending: { variant: 'warning', label: 'PENDING', icon: 'time-outline' },
      processing: { variant: 'info', label: 'PROCESSING', icon: 'sync-outline' },
      completed: { variant: 'success', label: 'COMPLETED', icon: 'checkmark-done-outline' },
      failed: { variant: 'destructive', label: 'FAILED', icon: 'close-circle-outline' },
      cancelled: { variant: 'warning', label: 'CANCELLED', icon: 'close-outline' },
    };
    return configs[status];
  };

  const handleRequestPayout = () => {
    const amount = parseInt(requestAmount);
    if (!amount || amount < 100) {
      alert('Minimum payout amount is ₹100');
      return;
    }
    if (amount > availableBalance) {
      alert('Insufficient balance');
      return;
    }
    // In real app: await payoutsApi.request(amount)
    setShowRequestModal(false);
    setRequestAmount('');
    alert(`Payout of ${formatCurrency(amount)} requested!`);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Balance Card */}
        <Card variant="elevated" style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Text variant="caption" color="muted" style={styles.balanceLabel}>
              AVAILABLE BALANCE
            </Text>
            <Badge variant="success" size="sm">LIVE</Badge>
          </View>
          <Text variant="display" weight="bold" color="foreground" style={{ fontFamily: typography.fontFamily.mono }}>
            {formatCurrency(availableBalance)}
          </Text>
          <View style={styles.balanceActions}>
            <Button variant="primary" size="md" onPress={() => setShowRequestModal(true)}>
              <Ionicons name="download-outline" size={18} color={colors.primaryForeground} style={{ marginRight: 6 }} />
              REQUEST PAYOUT
            </Button>
            <Button variant="outline" size="md" onPress={() => {}}>
              <Ionicons name="card-outline" size={18} color={colors.primary} style={{ marginRight: 6 }} />
              BANK DETAILS
            </Button>
          </View>
        </Card>

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <Card variant="outlined" style={styles.statCard}>
            <Text variant="caption" color="muted" style={styles.statLabel}>THIS MONTH</Text>
            <Text variant="h3" weight="bold" color="success" style={{ fontFamily: typography.fontFamily.mono }}>
              {formatCurrency(45000)}
            </Text>
          </Card>
          <Card variant="outlined" style={styles.statCard}>
            <Text variant="caption" color="muted" style={styles.statLabel}>PENDING</Text>
            <Text variant="h3" weight="bold" color="warning" style={{ fontFamily: typography.fontFamily.mono }}>
              {formatCurrency(32000)}
            </Text>
          </Card>
          <Card variant="outlined" style={styles.statCard}>
            <Text variant="caption" color="muted" style={styles.statLabel}>TOTAL PAID</Text>
            <Text variant="h3" weight="bold" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
              {formatCurrency(180000)}
            </Text>
          </Card>
        </View>

        {/* Payouts List */}
        <View style={styles.sectionHeader}>
          <Text variant="caption" color="muted" style={styles.sectionTitle}>
            PAYOUT HISTORY
          </Text>
          <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono }}>
            {payouts.length} TRANSACTIONS
          </Text>
        </View>

        <FlatList
          data={payouts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PayoutCard
              payout={item}
              formatCurrency={formatCurrency}
              formatDate={formatDate}
              getStatusConfig={getStatusConfig}
            />
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.listContent}
        />

        {/* Request Payout Modal */}
        {showRequestModal && (
          <View style={styles.modalOverlay} onTouchStart={() => setShowRequestModal(false)}>
            <View style={styles.modalContent} onTouchStart={(e) => e.stopPropagation()}>
              <Text variant="h3" weight="bold" color="foreground" style={styles.modalTitle}>
                REQUEST PAYOUT
              </Text>
              <Text variant="body-sm" color="muted" style={styles.modalText}>
                Available: {formatCurrency(availableBalance)} • Minimum: ₹100 • Processing: 1-2 business days
              </Text>
              <Input
                label="AMOUNT (₹)"
                placeholder="Enter amount"
                value={requestAmount}
                onChangeText={setRequestAmount}
                keyboardType="numeric"
                leftIcon={<Ionicons name="cash-outline" size={20} color={colors.muted} />}
                style={styles.modalInput}
              />
              <View style={styles.modalActions}>
                <Button variant="outline" size="md" fullWidth onPress={() => setShowRequestModal(false)}>
                  CANCEL
                </Button>
                <Button variant="primary" size="md" fullWidth onPress={handleRequestPayout}>
                  REQUEST PAYOUT
                </Button>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const PayoutCard = ({
  payout,
  formatCurrency,
  formatDate,
  getStatusConfig,
}: {
  payout: Payout;
  formatCurrency: (amount: number) => string;
  formatDate: (iso: string) => string;
  getStatusConfig: (status: PayoutStatus) => any;
}) => {
  const { colors } = useTheme();
  const statusConfig = getStatusConfig(payout.status);

  return (
    <Card variant="outlined" style={styles.payoutCard} onPress={() => {}}>
      <View style={styles.payoutHeader}>
        <View style={styles.payoutIdRow}>
          <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: typography.fontFamily.mono }}>
            {payout.id}
          </Text>
          <Badge variant={statusConfig.variant} size="sm">
            <Ionicons name={statusConfig.icon} size={12} style={{ marginRight: 4 }} />
            {statusConfig.label}
          </Badge>
        </View>
        <Text variant="caption" color="muted" style={styles.payoutDate}>
          {payout.requestedAt ? `REQUESTED ${formatDate(payout.requestedAt)}` : 'PENDING'}
        </Text>
      </View>

      <View style={styles.payoutAmountRow}>
        <Text variant="h3" weight="bold" color="foreground" style={{ fontFamily: typography.fontFamily.mono }}>
          {formatCurrency(payout.amount)}
        </Text>
        <View style={styles.payoutMeta}>
          {payout.processedAt && (
            <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono }}>
              PROCESSED {formatDate(payout.processedAt)}
            </Text>
          )}
          {payout.settledAt && (
            <Text variant="caption" color="success" style={{ fontFamily: typography.fontFamily.mono }}>
              SETTLED {formatDate(payout.settledAt)}
            </Text>
          )}
          {payout.failureReason && (
            <Text variant="caption" color="destructive" style={{ fontFamily: typography.fontFamily.mono }}>
              {payout.failureReason}
            </Text>
          )}
        </View>
      </View>

      <View style={styles.payoutBookings}>
        <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono, fontSize: 9 }}>
          BOOKINGS: {payout.bookings.join(', ')}
        </Text>
      </View>

      <View style={styles.payoutBank}>
        <View style={styles.bankRow}>
          <Ionicons name="card-outline" size={16} color={colors.muted} />
          <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono }}>
            {payout.bankAccount?.name ?? 'N/A'} • ****{payout.bankAccount?.accountNumber?.slice(-4) ?? '****'}
          </Text>
        </View>
        <View style={styles.bankRow}>
          <Ionicons name="business-outline" size={16} color={colors.muted} />
          <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono }}>
            {payout.bankAccount?.ifsc ?? 'N/A'}
          </Text>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    gap: 20,
  },
  balanceCard: {
    padding: 20,
    gap: 16,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    fontFamily: typography.fontFamily.mono,
    letterSpacing: 1,
  },
  balanceActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
    gap: 4,
  },
  statLabel: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 9,
    letterSpacing: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.mono,
    letterSpacing: 1,
  },
  listContent: {
    paddingVertical: 8,
  },
  separator: {
    height: 8,
  },
  payoutCard: {
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 16,
    gap: 12,
  },
  payoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  payoutIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  payoutDate: {
    fontFamily: typography.fontFamily.mono,
    fontSize: 10,
  },
  payoutAmountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  payoutMeta: {
    alignItems: 'flex-end',
    gap: 2,
  },
  payoutBookings: {
    marginTop: 4,
  },
  payoutBank: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
    gap: 4,
  },
  bankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    zIndex: 1000,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#121212',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    padding: 24,
    gap: 16,
  },
  modalTitle: {
    fontFamily: typography.fontFamily.mono,
    textAlign: 'center',
  },
  modalText: {
    textAlign: 'center',
    lineHeight: 20,
  },
  modalInput: {
    marginTop: 8,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
});