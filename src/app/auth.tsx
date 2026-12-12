// ============================================
// IRONYARD - Auth Screen
// ============================================

import React from 'react';
import { View, ScrollView, StyleSheet, Pressable, KeyboardAvoidingView, Platform, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, Card, CardHeader, CardContent, Button, Input, Badge } from '@/components/ui';
import { useAuthStore } from '@/store';
import { useToast } from '@/components/Toast';

// Theme constants for StyleSheet
const THEME_COLORS = {
  primary: '#FFB800',
  success: '#22C55E',
  foreground: '#FFFFFF',
  muted: '#71717A',
  mutedForeground: '#A1A1AA',
};
const THEME_TYPOGRAPHY = {
  fontFamily: {
    mono: 'JetBrainsMono-Regular',
  },
  fontSize: {
    md: 14,
  },
};

export default function AuthScreen() {
  const router = useRouter();
  const { spacing } = useTheme();
  const { setUser, setTokens } = useAuthStore();
  const { showToast } = useToast();

  const [step, setStep] = React.useState<'phone' | 'otp' | 'profile'>('phone');
  const [phone, setPhone] = React.useState('');
  const [otp, setOtp] = React.useState('');
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const formatPhone = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length > 10) return cleaned.slice(0, 10);
    return cleaned;
  };

  const handlePhoneSubmit = async () => {
    if (phone.length !== 10) {
      showToast('Enter a valid 10-digit mobile number', 'error');
      return;
    }
    setLoading(true);
    // Simulate OTP send
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setStep('otp');
    showToast('OTP sent to +91 ' + phone, 'success');
  };

  const handleOtpSubmit = async () => {
    if (otp.length !== 6) {
      showToast('Enter the 6-digit OTP', 'error');
      return;
    }
    setLoading(true);
    // Simulate OTP verification
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);

    // Check if user exists (mock)
    const existingUser = phone === '9876543210';
    if (existingUser) {
      setUser({
        id: 'CUST-01',
        phone: '+91 ' + phone,
        email: 'contractor@buildtech.in',
        name: 'Rajesh Kumar',
        role: 'customer',
        verified: true,
        kycStatus: 'verified',
        rating: 4.8,
        totalRatings: 47,
        createdAt: '2026-01-15T10:00:00Z',
        updatedAt: '2026-11-20T14:30:00Z',
      });
      setTokens('mock-jwt-token', 'mock-refresh-token');
      router.replace('/(tabs)');
      showToast('Welcome back, Rajesh!', 'success');
    } else {
      setStep('profile');
      showToast('OTP verified. Complete your profile.', 'success');
    }
  };

  const handleProfileSubmit = async () => {
    if (!name.trim()) {
      showToast('Enter your full name', 'error');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);

    setUser({
      id: `CUST-${Date.now().toString().slice(-4)}`,
      phone: '+91 ' + phone,
      email: email || undefined,
      name: name.trim(),
      role: 'customer',
      verified: true,
      kycStatus: 'pending',
      rating: 0,
      totalRatings: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setTokens('mock-jwt-token', 'mock-refresh-token');
    router.replace('/(tabs)');
    showToast('Account created! Welcome to Ironyard.', 'success');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
      keyboardVerticalOffset={0}
    >
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Logo */}
        <View style={styles.logoSection}>
          <View style={styles.logo}>
            <Text style={styles.logoIcon}>🚜</Text>
          </View>
          <Text variant="h1" weight="bold" color="foreground" style={styles.title}>
            IRONYARD
          </Text>
          <Text variant="caption" color="muted" style={styles.subtitle}>
            HEAVY EQUIPMENT MARKETPLACE
          </Text>
        </View>

        {/* Step Indicator */}
        <View style={styles.stepIndicator}>
          {['phone', 'otp', 'profile'].map((s, i) => (
            <View key={s} style={styles.stepItem}>
              <View
                style={[
                  styles.stepDot,
                  step === s ? styles.stepDotActive : i < ['phone', 'otp', 'profile'].indexOf(step) ? styles.stepDotCompleted : {},
                ]}
              />
              <Text
                variant="caption"
                color={step === s ? 'primary' : i < ['phone', 'otp', 'profile'].indexOf(step) ? 'success' : 'muted'}
                style={{
                  fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
                  marginTop: 4,
                  textTransform: 'uppercase',
                }}
              >
                {s.toUpperCase()}
              </Text>
            </View>
          ))}
        </View>

        {/* Phone Step */}
        {step === 'phone' && (
          <Card variant="elevated" padding="lg">
            <CardHeader title="MOBILE VERIFICATION" subtitle="Enter your 10-digit mobile number to continue" />
            <CardContent>
              <Input
                label="MOBILE NUMBER"
                placeholder="98765 43210"
                value={phone}
                onChangeText={(text) => setPhone(formatPhone(text))}
                keyboardType="phone-pad"
                maxLength={10}
                leftIcon={<Text variant="mono" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>+91</Text>}
              />
              <View style={styles.buttonRow}>
                <Button variant="primary" size="lg" fullWidth loading={loading} onPress={handlePhoneSubmit}>
                  SEND OTP
                </Button>
              </View>
            </CardContent>
          </Card>
        )}

        {/* OTP Step */}
        {step === 'otp' && (
          <Card variant="elevated" padding="lg">
            <CardHeader title="VERIFY OTP" subtitle={`6-digit code sent to +91 ${phone}`} />
            <CardContent>
              <View style={styles.otpContainer}>
                {[...Array(6)].map((_, i) => (
                  <TextInput
                    key={i}
                    style={[
                      styles.otpInput,
                      otp[i] ? styles.otpInputFilled : {},
                    ]}
                    value={otp[i] || ''}
                    onChangeText={(text) => {
                      if (text.length <= 1 && /^\d*$/.test(text)) {
                        setOtp(otp.slice(0, i) + text + otp.slice(i + 1));
                        if (text && i < 5) {
                          // Focus next input (would need refs in real implementation)
                        }
                      }
                    }}
                    maxLength={1}
                    keyboardType="number-pad"
                    textAlign="center"
                    autoComplete="one-time-code"
                  />
                ))}
              </View>
              <View style={styles.buttonRow}>
                <Button variant="primary" size="lg" fullWidth loading={loading} onPress={handleOtpSubmit}>
                  VERIFY
                </Button>
              </View>
              <Pressable onPress={() => { setStep('phone'); setOtp(''); }} style={styles.resendText} android_ripple={{ color: THEME_COLORS.mutedForeground }}>
                <Text variant="caption" color="primary" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                  RESEND OTP
                </Text>
              </Pressable>
            </CardContent>
          </Card>
        )}

        {/* Profile Step */}
        {step === 'profile' && (
          <Card variant="elevated" padding="lg">
            <CardHeader title="COMPLETE PROFILE" subtitle="Tell us about yourself" />
            <CardContent>
              <Input
                label="FULL NAME"
                placeholder="Rajesh Kumar"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                leftIcon={<Text style={styles.inputIcon}>👤</Text>}
              />
              <Input
                label="EMAIL (OPTIONAL)"
                placeholder="contractor@buildtech.in"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                leftIcon={<Text style={styles.inputIcon}>📧</Text>}
              />
              <View style={styles.buttonRow}>
                <Button variant="primary" size="lg" fullWidth loading={loading} onPress={handleProfileSubmit}>
                  CREATE ACCOUNT
                </Button>
              </View>
            </CardContent>
          </Card>
        )}

        {/* Demo Accounts */}
        <View style={styles.demoSection}>
          <Text variant="caption" color="muted" style={styles.demoLabel}>
            DEMO ACCOUNTS
          </Text>
          <View style={styles.demoAccounts}>
            <DemoAccount
              label="CUSTOMER"
              phone="98765 43210"
              onPress={() => { setPhone('9876543210'); handlePhoneSubmit(); }}
            />
            <DemoAccount
              label="OWNER"
              phone="98765 43211"
              onPress={() => { setPhone('9876543211'); handlePhoneSubmit(); }}
            />
            <DemoAccount
              label="ADMIN"
              phone="98765 43212"
              onPress={() => { setPhone('9876543212'); handlePhoneSubmit(); }}
            />
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text variant="caption" color="muted" style={styles.footerText}>
            BY CONTINUING, YOU AGREE TO OUR
          </Text>
          <View style={styles.footerLinks}>
            <Pressable onPress={() => router.push('/legal/terms')} android_ripple={{ color: THEME_COLORS.mutedForeground }}>
              <Text variant="caption" weight="medium" color="primary" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                TERMS OF SERVICE
              </Text>
            </Pressable>
            <Text variant="caption" color="muted">•</Text>
            <Pressable onPress={() => router.push('/legal/privacy')} android_ripple={{ color: THEME_COLORS.mutedForeground }}>
              <Text variant="caption" weight="medium" color="primary" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                PRIVACY POLICY
              </Text>
            </Pressable>
            <Text variant="caption" color="muted">•</Text>
            <Pressable onPress={() => router.push('/legal/dpdp')} android_ripple={{ color: THEME_COLORS.mutedForeground }}>
              <Text variant="caption" weight="medium" color="primary" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
                DPDP COMPLIANCE
              </Text>
            </Pressable>
          </View>
          <Text variant="caption" color="muted" style={styles.footerText}>
            IRONYARD v1.0.0 — SECURE • ESCROW • COMPLIANT
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ============================================
// Sub-components
// ============================================

interface DemoAccountProps {
  label: string;
  phone: string;
  onPress: () => void;
}

const DemoAccount = ({ label, phone, onPress }: DemoAccountProps) => {
  const { spacing } = useTheme();

  return (
    <Pressable onPress={onPress} style={styles.demoAccount} android_ripple={{ color: THEME_COLORS.mutedForeground }}>
      <Text variant="caption" weight="medium" color="foreground" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
        {label}
      </Text>
      <Text variant="caption" color="muted" style={{ fontFamily: THEME_TYPOGRAPHY.fontFamily.mono }}>
        {phone}
      </Text>
    </Pressable>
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
    paddingHorizontal: 24,
    paddingVertical: 32,
    gap: 24,
    alignItems: 'center',
  },
  logoSection: {
    alignItems: 'center',
    gap: 12,
    marginTop: 20,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 193, 7, 0.3)',
  },
  logoIcon: {
    fontSize: 36,
  },
  title: {
    textAlign: 'center',
    letterSpacing: 2,
  },
  subtitle: {
    letterSpacing: 3,
    fontWeight: '600',
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    width: '100%',
    maxWidth: 320,
  },
  stepItem: {
    flex: 1,
    alignItems: 'center',
  },
  stepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2a2a2a',
    borderWidth: 2,
    borderColor: '#333',
  },
  stepDotActive: {
    backgroundColor: THEME_COLORS.primary,
    borderColor: THEME_COLORS.primary,
  },
  stepDotCompleted: {
    backgroundColor: THEME_COLORS.success,
    borderColor: THEME_COLORS.success,
  },
  buttonRow: {
    marginTop: 8,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginVertical: 16,
  },
  otpInput: {
    width: 44,
    height: 56,
    backgroundColor: '#121212',
    borderWidth: 2,
    borderColor: '#333',
    borderRadius: 10,
    color: THEME_COLORS.foreground,
    fontFamily: THEME_TYPOGRAPHY.fontFamily.mono,
    fontSize: 24,
    textAlign: 'center',
  },
  otpInputFilled: {
    borderColor: THEME_COLORS.primary,
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
  },
  resendText: {
    marginTop: 16,
    alignSelf: 'center',
  },
  inputIcon: {
    fontSize: 18,
  },
  demoSection: {
    width: '100%',
    maxWidth: 320,
    gap: 12,
  },
  demoLabel: {
    textAlign: 'center',
    letterSpacing: 1,
  },
  demoAccounts: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  demoAccount: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#121212',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
    gap: 2,
  },
  footer: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
    gap: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderColor: '#2a2a2a',
  },
  footerLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 9,
    letterSpacing: 1,
  },
});