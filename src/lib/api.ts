// ============================================
// IRONYARD - API Layer
// ============================================

import { Vehicle, Site, Booking, User, WorkOrder, Rating, Dispute, Payout, Notification, ApiResponse, PaginatedResponse, SearchParams } from '@/types';

declare const process: { env: { EXPO_PUBLIC_API_URL?: string } };

const API_BASE_URL = (process as any).env.EXPO_PUBLIC_API_URL || 'https://api.ironyard.app/v1';

class ApiError extends Error {
  constructor(public status: number, public data: any) {
    super(data?.message || 'API Error');
    this.name = 'ApiError';
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Add auth token if available
  const token = getAuthToken();
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new ApiError(response.status, data);
  }

  return data;
}

function getAuthToken(): string | null {
  // In a real app, this would come from secure storage
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
}

function setAuthToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token);
  }
}

function clearAuthToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
  }
}

// ============================================
// Vehicles API
// ============================================

export const vehiclesApi = {
  list: (params?: SearchParams & { type?: string; status?: string; minRate?: number; maxRate?: number }) =>
    request<PaginatedResponse<Vehicle>>('/vehicles', {
      method: 'GET',
      // In real implementation, serialize params to query string
    }),

  get: (id: string) => request<Vehicle>(`/vehicles/${id}`),

  create: (data: Partial<Vehicle>) => request<Vehicle>('/vehicles', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  update: (id: string, data: Partial<Vehicle>) => request<Vehicle>(`/vehicles/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),

  delete: (id: string) => request<void>(`/vehicles/${id}`, {
    method: 'DELETE',
  }),

  getAvailable: (params?: { lat?: number; lng?: number; radius?: number; type?: string; date?: string }) =>
    request<Vehicle[]>('/vehicles/available', {
      method: 'GET',
    }),

  getByOwner: (ownerId: string) => request<Vehicle[]>(`/vehicles/owner/${ownerId}`),

  uploadImages: (id: string, images: File[]) => {
    const formData = new FormData();
    images.forEach((img) => formData.append('images', img));
    return request<{ urls: string[] }>(`/vehicles/${id}/images`, {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  },

  updateLocation: (id: string, lat: number, lng: number) => request<Vehicle>(`/vehicles/${id}/location`, {
    method: 'POST',
    body: JSON.stringify({ lat, lng }),
  }),
};

// ============================================
// Sites API
// ============================================

export const sitesApi = {
  list: (params?: SearchParams & { status?: string; type?: string }) =>
    request<PaginatedResponse<Site>>('/sites', {
      method: 'GET',
    }),

  get: (id: string) => request<Site>(`/sites/${id}`),

  create: (data: Partial<Site>) => request<Site>('/sites', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  update: (id: string, data: Partial<Site>) => request<Site>(`/sites/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),

  delete: (id: string) => request<void>(`/sites/${id}`, {
    method: 'DELETE',
  }),

  getActive: () => request<Site[]>('/sites/active'),

  getByManager: (managerId: string) => request<Site[]>(`/sites/manager/${managerId}`),

  getVehiclesAtSite: (siteId: string) => request<Vehicle[]>(`/sites/${siteId}/vehicles`),

  checkGeofence: (siteId: string, lat: number, lng: number) => request<{ inside: boolean; distance: number }>(`/sites/${siteId}/geofence`, {
    method: 'POST',
    body: JSON.stringify({ lat, lng }),
  }),

  uploadImages: (id: string, images: File[]) => {
    const formData = new FormData();
    images.forEach((img) => formData.append('images', img));
    return request<{ urls: string[] }>(`/sites/${id}/images`, {
      method: 'POST',
      body: formData,
      headers: {},
    });
  },
};

// ============================================
// Bookings API
// ============================================

export const bookingsApi = {
  list: (params?: SearchParams & { status?: Booking['status']; role?: 'customer' | 'owner' }) =>
    request<PaginatedResponse<Booking>>('/bookings', {
      method: 'GET',
    }),

  get: (id: string) => request<Booking>(`/bookings/${id}`),

  create: (data: Partial<Booking>) => request<Booking>('/bookings', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  update: (id: string, data: Partial<Booking>) => request<Booking>(`/bookings/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),

  updateStatus: (id: string, status: Booking['status']) => request<Booking>(`/bookings/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }),

  checkIn: (id: string, data: { lat: number; lng: number; photos?: string[]; notes?: string }) => request<Booking>(`/bookings/${id}/checkin`, {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  checkOut: (id: string, data: { lat: number; lng: number; photos?: string[]; notes?: string; fuelUsed?: number; idleHours?: number }) => request<Booking>(`/bookings/${id}/checkout`, {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  cancel: (id: string, reason: string) => request<Booking>(`/bookings/${id}/cancel`, {
    method: 'POST',
    body: JSON.stringify({ reason }),
  }),

  getTimeline: (id: string) => request<any[]>(`/bookings/${id}/timeline`),

  getWorkOrders: (bookingId: string) => request<WorkOrder[]>(`/bookings/${bookingId}/work-orders`),
};

// ============================================
// Auth API
// ============================================

export const authApi = {
  sendOTP: (phone: string) => request<{ success: boolean; expiresIn: number }>('/auth/send-otp', {
    method: 'POST',
    body: JSON.stringify({ phone }),
  }),

  verifyOTP: (phone: string, otp: string) => request<{ user: User; token: string }>('/auth/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ phone, otp }),
  }),

  completeProfile: (data: Partial<User>) => request<{ user: User; token: string }>('/auth/complete-profile', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  refreshToken: () => request<{ token: string }>('/auth/refresh', {
    method: 'POST',
  }),

  logout: () => request<void>('/auth/logout', {
    method: 'POST',
  }),

  getProfile: () => request<User>('/auth/profile'),

  updateProfile: (data: Partial<User>) => request<User>('/auth/profile', {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),

  uploadDocument: (type: string, file: File) => {
    const formData = new FormData();
    formData.append('document', file);
    formData.append('type', type);
    return request<{ url: string; verified: boolean }>('/auth/documents', {
      method: 'POST',
      body: formData,
      headers: {},
    });
  },
};

// ============================================
// Users API
// ============================================

export const usersApi = {
  get: (id: string) => request<User>(`/users/${id}`),

  getRating: (id: string) => request<Rating>(`/users/${id}/rating`),

  rate: (userId: string, data: { rating: number; comment?: string; bookingId: string }) => request<Rating>(`/users/${userId}/rate`, {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  getBookings: (userId: string, role: 'customer' | 'owner') => request<Booking[]>(`/users/${userId}/bookings?role=${role}`),
};

// ============================================
// Payments API
// ============================================

export const paymentsApi = {
  createOrder: (bookingId: string) => request<{ orderId: string; amount: number; currency: string }>('/payments/create-order', {
    method: 'POST',
    body: JSON.stringify({ bookingId }),
  }),

  verifyPayment: (orderId: string, paymentId: string, signature: string) => request<{ success: boolean }>('/payments/verify', {
    method: 'POST',
    body: JSON.stringify({ orderId, paymentId, signature }),
  }),

  getPayouts: (params?: SearchParams & { status?: Payout['status'] }) => request<PaginatedResponse<Payout>>('/payments/payouts', {
    method: 'GET',
  }),

  requestPayout: (amount: number) => request<Payout>('/payments/payouts/request', {
    method: 'POST',
    body: JSON.stringify({ amount }),
  }),

  getEscrowDetails: (bookingId: string) => request<any>(`/payments/escrow/${bookingId}`),
};

// ============================================
// Notifications API
// ============================================

export const notificationsApi = {
  list: (params?: SearchParams & { unreadOnly?: boolean }) => request<PaginatedResponse<Notification>>('/notifications', {
    method: 'GET',
  }),

  markAsRead: (id: string) => request<Notification>(`/notifications/${id}/read`, {
    method: 'PATCH',
  }),

  markAllAsRead: () => request<void>('/notifications/read-all', {
    method: 'POST',
  }),

  getUnreadCount: () => request<{ count: number }>('/notifications/unread-count'),
};

// ============================================
// Disputes API
// ============================================

export const disputesApi = {
  list: (params?: SearchParams & { status?: Dispute['status'] }) => request<PaginatedResponse<Dispute>>('/disputes', {
    method: 'GET',
  }),

  get: (id: string) => request<Dispute>(`/disputes/${id}`),

  create: (data: Partial<Dispute>) => request<Dispute>('/disputes', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  addEvidence: (id: string, files: File[]) => {
    const formData = new FormData();
    files.forEach((f) => formData.append('evidence', f));
    return request<Dispute>(`/disputes/${id}/evidence`, {
      method: 'POST',
      body: formData,
      headers: {},
    });
  },

  resolve: (id: string, resolution: string, decidedInFavorOf: 'customer' | 'owner') => request<Dispute>(`/disputes/${id}/resolve`, {
    method: 'POST',
    body: JSON.stringify({ resolution, decidedInFavorOf }),
  }),
};

// ============================================
// Analytics API
// ============================================

export const analyticsApi = {
  getDashboardStats: () => request<{
    totalVehicles: number;
    activeBookings: number;
    totalRevenue: number;
    avgRating: number;
    vehiclesByType: Record<string, number>;
    bookingsByStatus: Record<string, number>;
    revenueByMonth: Array<{ month: string; revenue: number }>;
  }>('/analytics/dashboard'),

  getVehiclePerformance: (vehicleId: string) => request<{
    utilizationRate: number;
    totalHours: number;
    revenue: number;
    avgRating: number;
    bookingsCount: number;
  }>(`/analytics/vehicles/${vehicleId}`),

  getSitePerformance: (siteId: string) => request<{
    totalBookings: number;
    activeVehicles: number;
    utilizationRate: number;
    safetyScore: number;
  }>(`/analytics/sites/${siteId}`),
};

// ============================================
// Export all APIs
// ============================================

export const api = {
  vehicles: vehiclesApi,
  sites: sitesApi,
  bookings: bookingsApi,
  auth: authApi,
  users: usersApi,
  payments: paymentsApi,
  notifications: notificationsApi,
  disputes: disputesApi,
  analytics: analyticsApi,
};

export { ApiError };