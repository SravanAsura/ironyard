// ============================================
// IRONYARD - Chat Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, TextInput } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, Avatar, Button, Ionicons } from '@/components/ui';
import { useAuthStore } from '@/store';

const THEME_COLORS = {
  background: '#0a0a0a',
  surface: '#14181c',
  surfaceElevated: '#1a1f26',
  border: '#2a2a2a',
  borderFocus: '#FFB800',
  foreground: '#ffffff',
  mutedForeground: '#a0a0a0',
  caution: '#FFB800',
  cautionSoft: '#3d3400',
  textInverse: '#0a0a0a',
  danger: '#ff4444',
  dangerSoft: '#3d1a1a',
  success: '#00cc88',
  successSoft: '#003d2a',
  info: '#0088ff',
  infoSoft: '#001a3d',
};

const THEME_TYPOGRAPHY = {
  fontFamily: {
    mono: 'JetBrainsMono-Regular',
    monoMedium: 'JetBrainsMono-Medium',
    monoBold: 'JetBrainsMono-Bold',
    sans: 'Inter-Regular',
    sansMedium: 'Inter-Medium',
    sansBold: 'Inter-Bold',
    display: 'JetBrainsMono-Medium',
  },
  fontSize: {
    xs: 11,
    sm: 12,
    base: 14,
    lg: 16,
    xl: 18,
    '2xl': 20,
    '3xl': 24,
    '4xl': 32,
    caption: 11,
    small: 12,
    body: 14,
    h4: 16,
    h3: 18,
    h2: 20,
    h1: 24,
    display: 32,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
};

type Message = {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  read: boolean;
  type: 'text' | 'image' | 'location' | 'system';
};

export default function ChatScreen() {
  const router = useRouter();
  const searchParams = useLocalSearchParams();
  const { spacing } = useTheme();
  const { user } = useAuthStore();

  const otherUserId = searchParams.id as string;

  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: '1',
      senderId: otherUserId,
      senderName: 'Rajesh Kumar',
      text: 'Hello! I saw your booking request for the JCB.',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      read: true,
      type: 'text',
    },
    {
      id: '2',
      senderId: user?.id || 'current',
      senderName: 'You',
      text: 'Yes, I need it for 3 days at the construction site.',
      timestamp: new Date(Date.now() - 3500000).toISOString(),
      read: true,
      type: 'text',
    },
    {
      id: '3',
      senderId: otherUserId,
      senderName: 'Rajesh Kumar',
      text: 'Available from Monday. Operator included. Rate is ₹850/hr.',
      timestamp: new Date(Date.now() - 3400000).toISOString(),
      read: true,
      type: 'text',
    },
    {
      id: '4',
      senderId: otherUserId,
      senderName: 'Rajesh Kumar',
      text: 'Here are the equipment docs.',
      timestamp: new Date(Date.now() - 3300000).toISOString(),
      read: true,
      type: 'image',
    },
    {
      id: '5',
      senderId: user?.id || 'current',
      senderName: 'You',
      text: 'Perfect. Let me book it for Monday 8 AM.',
      timestamp: new Date(Date.now() - 3200000).toISOString(),
      read: true,
      type: 'text',
    },
  ]);

  const [inputText, setInputText] = React.useState('');
  const [showAttachments, setShowAttachments] = React.useState(false);
  const scrollViewRef = React.useRef<ScrollView>(null);

  const isCurrentUser = (senderId: string) => senderId === user?.id;

  const formatTime = (iso: string) => {
    const date = new Date(iso);
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: user?.id || 'current',
      senderName: 'You',
      text: inputText,
      timestamp: new Date().toISOString(),
      read: false,
      type: 'text',
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText('');

    // Auto-scroll to bottom
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
      keyboardVerticalOffset={0}
    >
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.chatHeader}>
          <Avatar name="Rajesh Kumar" size="md" style={styles.headerAvatar} />
          <View style={styles.headerInfo}>
            <Text variant="mono" weight="semibold" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
              Rajesh Kumar
            </Text>
            <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
              Fleet Owner • Online
            </Text>
          </View>
          <Button variant="ghost" size="sm" onPress={() => {}}>
            <Ionicons name="call-outline" size={22} color={THEME_COLORS.caution} />
          </Button>
        </View>

        {/* Messages */}
        <View style={styles.messagesContainer}>
          {messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isOwn={isCurrentUser(msg.senderId)}
              formatTime={formatTime}
            />
          ))}
        </View>

        {/* Attachments Menu */}
        {showAttachments && (
          <View style={styles.attachmentsMenu}>
            <AttachmentOption icon="image-outline" label="PHOTO" onPress={() => {}} />
            <AttachmentOption icon="location-outline" label="LOCATION" onPress={() => {}} />
            <AttachmentOption icon="document-outline" label="DOCUMENT" onPress={() => {}} />
            <AttachmentOption icon="camera-outline" label="CAMERA" onPress={() => {}} />
          </View>
        )}
      </ScrollView>

      {/* Input Bar */}
      <View style={styles.inputBar}>
        <Button variant="ghost" size="md" onPress={() => setShowAttachments(!showAttachments)} style={styles.attachButton}>
          <Ionicons name={showAttachments ? 'close-outline' : 'attach-outline'} size={24} color={THEME_COLORS.caution} />
        </Button>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type a message..."
          maxLength={1000}
          multiline={true}
        />
        <Button variant="primary" size="md" onPress={handleSend} disabled={!inputText.trim()} style={styles.sendButton}>
          <Ionicons name="send-outline" size={22} color={THEME_COLORS.textInverse} />
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
}

const MessageBubble = ({
  message,
  isOwn,
  formatTime,
}: {
  message: Message;
  isOwn: boolean;
  formatTime: (iso: string) => string;
}) => {
  const bubbleColor = isOwn ? THEME_COLORS.caution : '#1a1a1a';
  const textColor = isOwn ? THEME_COLORS.textInverse : THEME_COLORS.foreground;

  return (
    <View style={[styles.messageRow, isOwn && styles.messageRowOwn]}>
      {!isOwn && (
        <Avatar name={message.senderName} size="sm" style={styles.messageAvatar} />
      )}
      <View style={styles.messageWrapper}>
        {!isOwn && (
          <Text variant="caption" color="muted" style={[styles.senderName, { fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }]}>
            {message.senderName}
          </Text>
        )}
        <View style={[styles.bubble, { backgroundColor: bubbleColor }]}>
          {message.type === 'image' && (
            <View style={styles.imageMessage}>
              <View style={styles.imagePlaceholder}>
                <Ionicons name="image-outline" size={32} color={THEME_COLORS.mutedForeground} />
                <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono, marginTop: 4 }}>
                  EQUIPMENT DOCUMENT
                </Text>
              </View>
            </View>
          )}
          {message.type === 'text' && (
            <Text variant="body-sm" style={[styles.messageText, { color: textColor }]}>
              {message.text}
            </Text>
          )}
          {message.type === 'system' && (
            <Text variant="caption" color="muted" style={[styles.systemMessage, { fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }]}>
              {message.text}
            </Text>
          )}
          <View style={styles.messageMeta}>
            <Text variant="caption" color={isOwn ? 'muted' : 'muted'} style={[styles.messageTime, { fontFamily: THEME_TYPOGRAPHY.fontFamily.mono, color: isOwn ? 'rgba(0,0,0,0.5)' : THEME_COLORS.mutedForeground }]}>
              {formatTime(message.timestamp)}
            </Text>
            {isOwn && (
              <Ionicons
                name={message.read ? 'checkmark-done-outline' : 'checkmark-outline'}
                size={14}
                color={message.read ? THEME_COLORS.success : 'rgba(0,0,0,0.5)'}
                style={styles.readIcon}
              />
            )}
          </View>
        </View>
      </View>
      {isOwn && <View style={styles.messageAvatarSpacer} />}
    </View>
  );
};

const AttachmentOption = ({
  icon,
  label,
  onPress,
}: {
  icon: 'image-outline' | 'location-outline' | 'document-outline' | 'camera-outline';
  label: string;
  onPress: () => void;
}) => {
  return (
    <Button variant="outline" size="sm" fullWidth onPress={onPress} style={styles.attachmentOption}>
      <Ionicons name={icon} size={20} color={THEME_COLORS.caution} style={{ marginRight: 10 }} />
      <Text variant="mono" weight="medium" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
        {label}
      </Text>
    </Button>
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    gap: 12,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: '#2a2a2a',
    marginHorizontal: -16,
    marginTop: -20,
    marginBottom: 8,
  },
  headerAvatar: {
    flexShrink: 0,
  },
  headerInfo: {
    flex: 1,
    gap: 2,
  },
  messagesContainer: {
    gap: 8,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  messageRowOwn: {
    flexDirection: 'row-reverse',
  },
  messageAvatar: {
    width: 28,
    height: 28,
  },
  messageAvatarSpacer: {
    width: 28,
    height: 28,
  },
  messageWrapper: {
    flex: 1,
    maxWidth: '80%',
    gap: 2,
  },
  senderName: {
    marginLeft: 4,
    fontSize: 9,
    letterSpacing: 1,
  },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderBottomLeftRadius: 0,
  },
  messageText: {
    lineHeight: 20,
  },
  systemMessage: {
    textAlign: 'center',
    fontSize: 10,
    letterSpacing: 1,
  },
  messageMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
    marginTop: 4,
  },
  messageTime: {
    fontSize: 9,
  },
  readIcon: {
    marginLeft: 2,
  },
  imageMessage: {
    width: 200,
    height: 150,
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    borderStyle: 'dashed',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
    backgroundColor: '#0a0a0a',
  },
  attachButton: {
    padding: 8,
    marginBottom: 4,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#121212',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: THEME_COLORS.foreground,
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    fontSize: 14,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  sendButton: {
    padding: 8,
    marginBottom: 4,
    marginLeft: 4,
  },
  attachmentsMenu: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
    marginTop: 8,
  },
  attachmentOption: {
    flex: 1,
    minWidth: '45%',
    justifyContent: 'center',
    gap: 8,
  },
});