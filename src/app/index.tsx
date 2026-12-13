// ============================================
// IRONYARD - Entry Point (Redirects to Tabs)
// ============================================

import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useRootNavigationState } from 'expo-router';
import { useAuthStore } from '@/store';

export default function Index() {
  const router = useRouter();
  const rootNavigationState = useRootNavigationState();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!rootNavigationState?.key) return;
    router.replace(isAuthenticated ? '/(tabs)' : '/auth');
  }, [isAuthenticated, router, rootNavigationState?.key]);

  return null;
}
