// ============================================
// IRONYARD - Booking Flow Index (Redirect)
// ============================================

import React from 'react';
import { useRouter } from 'expo-router';

export default function BookingIndexScreen() {
  const router = useRouter();

  React.useEffect(() => {
    router.replace('/booking/new');
  }, [router]);

  return null;
}