// ============================================
// IRONYARD - Entry Point (Redirects to Tabs)
// ============================================

import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store';

export default function Index() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
    } else {
      router.replace('/auth');
    }
  }, [isAuthenticated, router]);

  return null;
}