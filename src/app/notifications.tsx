// ============================================
// IRONYARD - Notifications Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, FlatList, Pressable } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Badge, Button, Ionicons } from '@/components/ui';
import { useNotificationStore } from '@/store';
import { Notification } from '@/types';
import { colors, typography } from '@/styles/theme';

export default function NotificationsScreen() {
  const { colors: themeColors, spacing } = useTheme();
  const { notifications, markAsRead, markAllAsRead, unreadCount } = useNotificationStore();

  const [filter, setFilter] = React.useState<'all' | 'unread'>('all');

  const filteredNotifications = filter === 'unread' ?
    notifications.filter((n) => !n.read) : notifications;

  const groupedNotifications = React.useMemo(() => {
    const groups: Record<string, Notification[]> = {};
    filteredNotifications.forEach((n) => {
      const date = new Date(n.createdAt).toLocaleDateString('en-IN', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      if (!groups[date]) groups[date] = [];
      groups[date].push(n);
    });
    return groups;
  }, [filteredNotifications]);

  const formatTime = (iso: string) => {
    const date = new Date(iso);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  };

  const getNotificationIcon = (type: Notification['type']) => {
    const icons: Record<Notification['type'], string> = {
      booking_request: 'calendar-outline',
      booking_confirmed: 'calendar-check-outline',
      booking_started: 'play-circle-outline',
      booking_completed: 'checkmark-circle-outline',
      dispute: 'alert-circle-outline',
      rating: 'star-outline',
      document_expiry: 'document-text-outline',
      system: 'information-circle-outline',
      payout: 'cash-outline',
    };
    return icons[type] || 'notifications-outline';
  };

  const getNotificationColor = (type: Notification['type']) => {
    const typeColors: Record<Notification['type'], string> = {
      booking_request: '#FFC107',
      booking_confirmed: '#4CAF50',
      booking_started: '#2196F3',
      booking_completed: '#4CAF50',
      dispute: '#F44336',
      rating: '#FF9800',
      document_expiry: '#FF9800',
      system: '#2196F3',
      payout: '#4CAF50',
    };
    return typeColors[type] || colors.primary;
  };

  const handlePress = (notification: Notification) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text variant="h1" weight="bold" color="foreground">
            NOTIFICATIONS
          </Text>
          {unreadCount > 0 && (
            <Badge variant="danger" size="sm">
              {unreadCount}
            </Badge>
          )}
        </View>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onPress={() => markAllAsRead()}>
            <Text variant="mono" weight="semibold" color="primary" style={{ fontFamily: typography.fontFamily.mono }}>
              MARK ALL READ
            </Text>
          </Button>
        )}
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        <Pressable onPress={() => setFilter('all')} style={[
          styles.filterTab,
          filter === 'all' && styles.filterTabActive,
        ]}>
          <Text variant="mono" weight={filter === 'all' ? 'semibold' : 'regular'} color={filter === 'all' ? 'primary' : 'muted'} style={{ fontFamily: typography.fontFamily.mono, fontSize: 11 }}>
            ALL
          </Text>
          <View style={[
            styles.filterTabIndicator,
            filter === 'all' && styles.filterTabIndicatorActive,
          ]} />
        </Pressable>
        <Pressable onPress={() => setFilter('unread')} style={[
          styles.filterTab,
          filter === 'unread' && styles.filterTabActive,
        ]}>
          <Text variant="mono" weight={filter === 'unread' ? 'semibold' : 'regular'} color={filter === 'unread' ? 'primary' : 'muted'} style={{ fontFamily: typography.fontFamily.mono, fontSize: 11 }}>
            UNREAD
          </Text>
          <Text variant="caption" color={filter === 'unread' ? 'primary' : 'muted'} style={{ fontFamily: typography.fontFamily.mono, fontSize: 10, marginLeft: 4 }}>
            {notifications.filter((n) => !n.read).length}
          </Text>
          <View style={[
            styles.filterTabIndicator,
            filter === 'unread' && styles.filterTabIndicatorActive,
          ]} />
        </Pressable>
      </View>

      {/* Notifications List */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {Object.keys(groupedNotifications).length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="notifications-off-outline" size={64} color={colors.muted} style={styles.emptyIcon} />
            <Text variant="h3" weight="medium" color="muted" style={styles.emptyTitle}>
              NO NOTIFICATIONS
            </Text>
            <Text variant="caption" color="muted" style={styles.emptySubtitle}>
              {filter === 'unread' ? 'All caught up!' : 'You\'re all caught up.'}
            </Text>
          </View>
        ) : (
          Object.entries(groupedNotifications).map(([date, items]) => (
            <View key={date} style={styles.dateGroup}>
              <Text variant="caption" color="muted" style={styles.dateHeader}>
                {date.toUpperCase()}
              </Text>
              {items.map((notification) => (
                <NotificationCard
                  key={notification.id}
                  notification={notification}
                  formatTime={formatTime}
                  getIcon={getNotificationIcon}
                  getColor={getNotificationColor}
                  onPress={() => handlePress(notification)}
                />
              ))}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const NotificationCard = ({
  notification,
  formatTime,
  getIcon,
  getColor,
  onPress,
}: {
  notification: Notification;
  formatTime: (iso: string) => string;
  getIcon: (type: Notification['type']) => string;
  getColor: (type: Notification['type']) => string;
  onPress: () => void;
}) => {
  const { colors, typography } = useTheme();

  const iconName = getIcon(notification.type);
  const iconColor = getColor(notification.type);

  const cardStyle = notification.read
      ? [styles.notificationCard]
      : [styles.notificationCard, styles.notificationCardUnread];

    return (
    <Card
      variant={notification.read ? 'outlined' : 'elevated'}
      style={cardStyle}
      onPress={onPress}
    >
      <View style={styles.notificationRow}>
        <View style={[styles.notificationIcon, { backgroundColor: `${iconColor}20` }]}>
          <Ionicons name={iconName} size={22} color={iconColor} />
        </View>
        <View style={styles.notificationContent}>
          <View style={styles.notificationHeader}>
            <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: typography.fontFamily.mono }}>
              {notification.title}
            </Text>
            <Text variant="caption" color="muted" style={[styles.notificationTime, { fontFamily: typography.fontFamily.mono }]}>
              {formatTime(notification.createdAt)}
            </Text>
          </View>
          <Text variant="body-sm" color={notification.read ? 'muted' : 'foreground'} style={styles.notificationBody} numberOfLines={2}>
            {notification.body}
          </Text>
          <View style={styles.notificationMeta}>
            <View style={styles.badgeContainer}>
              <Badge variant="outline" size="sm">
                <Text variant="caption" color="muted" style={{ fontFamily: typography.fontFamily.mono, fontSize: 10, letterSpacing: 0.5 }}>
                  {notification.type.toUpperCase()}
                </Text>
              </Badge>
            </View>
            {!notification.read && (
              <View style={styles.unreadDot} />
            )}
          </View>
        </View>
        <Ionicons name="chevron-forward-outline" size={20} color={colors.muted} style={styles.chevron} />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: '#2a2a2a',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  filterTabs: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#2a2a2a',
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 4,
  },
  filterTabActive: {},
  filterTabIndicator: {
    height: 2,
    backgroundColor: '#2a2a2a',
    marginTop: 4,
    borderRadius: 1,
  },
  filterTabIndicatorActive: {
    backgroundColor: colors.primary,
  },
  scrollView: {
    flex: 1,
  },
  dateGroup: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  dateHeader: {
    fontFamily: typography.fontFamily.mono,
    letterSpacing: 1,
    fontSize: 10,
  },
  notificationCard: {
    marginHorizontal: 16,
    marginBottom: 8,
  },
  notificationCardUnread: {
    backgroundColor: 'rgba(255, 193, 7, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 193, 7, 0.3)',
  },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  notificationIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  notificationContent: {
    flex: 1,
    gap: 6,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notificationTime: {
    fontSize: 10,
  },
  notificationBody: {
    lineHeight: 20,
  },
  notificationMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  badgeContainer: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  chevron: {
    marginTop: 2,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    gap: 12,
  },
  emptyIcon: {
    marginBottom: 8,
  },
  emptyTitle: {
    textAlign: 'center',
    fontFamily: typography.fontFamily.mono,
  },
  emptySubtitle: {
    textAlign: 'center',
    fontFamily: typography.fontFamily.mono,
  },
});