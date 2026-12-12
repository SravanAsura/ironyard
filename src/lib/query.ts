// ============================================
// IRONYARD - React Query Hooks
// ============================================

import { useQuery, useMutation, useQueryClient, QueryKey } from '@tanstack/react-query';
import { api, vehiclesApi, sitesApi, bookingsApi, authApi, paymentsApi, notificationsApi, disputesApi, analyticsApi } from './api';
import { Vehicle, Site, Booking, User, Payout, Notification, Dispute, WorkOrder, SearchParams } from '@/types';

// ============================================
// Query Keys
// ============================================

export const queryKeys = {
  vehicles: {
    all: ['vehicles'] as QueryKey,
    list: (params?: SearchParams) => [...queryKeys.vehicles.all, 'list', params] as QueryKey,
    available: (params?: any) => [...queryKeys.vehicles.all, 'available', params] as QueryKey,
    detail: (id: string) => [...queryKeys.vehicles.all, 'detail', id] as QueryKey,
    byOwner: (ownerId: string) => [...queryKeys.vehicles.all, 'owner', ownerId] as QueryKey,
  },
  sites: {
    all: ['sites'] as QueryKey,
    list: (params?: SearchParams) => [...queryKeys.sites.all, 'list', params] as QueryKey,
    active: () => [...queryKeys.sites.all, 'active'] as QueryKey,
    detail: (id: string) => [...queryKeys.sites.all, 'detail', id] as QueryKey,
    byManager: (managerId: string) => [...queryKeys.sites.all, 'manager', managerId] as QueryKey,
    vehicles: (siteId: string) => [...queryKeys.sites.all, 'vehicles', siteId] as QueryKey,
  },
  bookings: {
    all: ['bookings'] as QueryKey,
    list: (params?: SearchParams & { status?: Booking['status']; role?: string }) => [...queryKeys.bookings.all, 'list', params] as QueryKey,
    detail: (id: string) => [...queryKeys.bookings.all, 'detail', id] as QueryKey,
    timeline: (id: string) => [...queryKeys.bookings.all, 'timeline', id] as QueryKey,
    workOrders: (bookingId: string) => [...queryKeys.bookings.all, 'workOrders', bookingId] as QueryKey,
  },
  auth: {
    profile: ['auth', 'profile'] as QueryKey,
  },
  users: {
    detail: (id: string) => ['users', 'detail', id] as QueryKey,
    rating: (id: string) => ['users', 'rating', id] as QueryKey,
    bookings: (userId: string, role: string) => ['users', 'bookings', userId, role] as QueryKey,
  },
  payments: {
    payouts: (params?: SearchParams) => ['payments', 'payouts', params] as QueryKey,
    escrow: (bookingId: string) => ['payments', 'escrow', bookingId] as QueryKey,
  },
  notifications: {
    all: ['notifications'] as QueryKey,
    list: (params?: SearchParams) => [...queryKeys.notifications.all, 'list', params] as QueryKey,
    unreadCount: ['notifications', 'unreadCount'] as QueryKey,
  },
  disputes: {
    all: ['disputes'] as QueryKey,
    list: (params?: SearchParams) => [...queryKeys.disputes.all, 'list', params] as QueryKey,
    detail: (id: string) => [...queryKeys.disputes.all, 'detail', id] as QueryKey,
  },
  analytics: {
    dashboard: ['analytics', 'dashboard'] as QueryKey,
    vehicle: (vehicleId: string) => ['analytics', 'vehicle', vehicleId] as QueryKey,
    site: (siteId: string) => ['analytics', 'site', siteId] as QueryKey,
  },
};

// ============================================
// Vehicle Hooks
// ============================================

export function useVehicles(params?: SearchParams) {
  return useQuery({
    queryKey: queryKeys.vehicles.list(params),
    queryFn: () => vehiclesApi.list(params),
    staleTime: 30000,
  });
}

export function useAvailableVehicles(params?: any) {
  return useQuery({
    queryKey: queryKeys.vehicles.available(params),
    queryFn: () => vehiclesApi.getAvailable(params),
    staleTime: 60000,
  });
}

export function useVehicle(id: string) {
  return useQuery({
    queryKey: queryKeys.vehicles.detail(id),
    queryFn: () => vehiclesApi.get(id),
    enabled: !!id,
    staleTime: 60000,
  });
}

export function useVehiclesByOwner(ownerId: string) {
  return useQuery({
    queryKey: queryKeys.vehicles.byOwner(ownerId),
    queryFn: () => vehiclesApi.getByOwner(ownerId),
    enabled: !!ownerId,
    staleTime: 60000,
  });
}

export function useCreateVehicle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Vehicle>) => vehiclesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.vehicles.all });
    },
  });
}

export function useUpdateVehicle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Vehicle> }) => vehiclesApi.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.vehicles.detail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.vehicles.all });
    },
  });
}

export function useUpdateVehicleLocation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, lat, lng }: { id: string; lat: number; lng: number }) => vehiclesApi.updateLocation(id, lat, lng),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.vehicles.detail(id) });
    },
  });
}

// ============================================
// Site Hooks
// ============================================

export function useSites(params?: SearchParams) {
  return useQuery({
    queryKey: queryKeys.sites.list(params),
    queryFn: () => sitesApi.list(params),
    staleTime: 30000,
  });
}

export function useActiveSites() {
  return useQuery({
    queryKey: queryKeys.sites.active(),
    queryFn: () => sitesApi.getActive(),
    staleTime: 60000,
  });
}

export function useSite(id: string) {
  return useQuery({
    queryKey: queryKeys.sites.detail(id),
    queryFn: () => sitesApi.get(id),
    enabled: !!id,
    staleTime: 60000,
  });
}

export function useSitesByManager(managerId: string) {
  return useQuery({
    queryKey: queryKeys.sites.byManager(managerId),
    queryFn: () => sitesApi.getByManager(managerId),
    enabled: !!managerId,
    staleTime: 60000,
  });
}

export function useVehiclesAtSite(siteId: string) {
  return useQuery({
    queryKey: queryKeys.sites.vehicles(siteId),
    queryFn: () => sitesApi.getVehiclesAtSite(siteId),
    enabled: !!siteId,
    staleTime: 60000,
  });
}

export function useCheckGeofence() {
  return useMutation({
    mutationFn: ({ siteId, lat, lng }: { siteId: string; lat: number; lng: number }) => sitesApi.checkGeofence(siteId, lat, lng),
  });
}

export function useCreateSite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Site>) => sitesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.sites.all });
    },
  });
}

export function useUpdateSite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Site> }) => sitesApi.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.sites.detail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.sites.all });
    },
  });
}

// ============================================
// Booking Hooks
// ============================================

export function useBookings(params?: SearchParams & { status?: Booking['status']; role?: 'customer' | 'owner' }) {
  return useQuery({
    queryKey: queryKeys.bookings.list(params),
    queryFn: () => bookingsApi.list(params),
    staleTime: 30000,
  });
}

export function useBooking(id: string) {
  return useQuery({
    queryKey: queryKeys.bookings.detail(id),
    queryFn: () => bookingsApi.get(id),
    enabled: !!id,
    staleTime: 10000,
  });
}

export function useBookingTimeline(id: string) {
  return useQuery({
    queryKey: queryKeys.bookings.timeline(id),
    queryFn: () => bookingsApi.getTimeline(id),
    enabled: !!id,
    staleTime: 10000,
  });
}

export function useBookingWorkOrders(bookingId: string) {
  return useQuery({
    queryKey: queryKeys.bookings.workOrders(bookingId),
    queryFn: () => bookingsApi.getWorkOrders(bookingId),
    enabled: !!bookingId,
    staleTime: 30000,
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Booking>) => bookingsApi.create(data),
    onSuccess: (newBooking) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
      queryClient.setQueryData(queryKeys.bookings.detail(newBooking.id), newBooking);
    },
  });
}

export function useUpdateBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Booking> }) => bookingsApi.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.detail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
    },
  });
}

export function useUpdateBookingStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: Booking['status'] }) => bookingsApi.updateStatus(id, status),
    onSuccess: (updatedBooking, { id }) => {
      queryClient.setQueryData(queryKeys.bookings.detail(id), updatedBooking);
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
    },
  });
}

export function useCheckIn() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { lat: number; lng: number; photos?: string[]; notes?: string } }) => bookingsApi.checkIn(id, data),
    onSuccess: (updatedBooking, { id }) => {
      queryClient.setQueryData(queryKeys.bookings.detail(id), updatedBooking);
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
    },
  });
}

export function useCheckOut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { lat: number; lng: number; photos?: string[]; notes?: string; fuelUsed?: number; idleHours?: number } }) => bookingsApi.checkOut(id, data),
    onSuccess: (updatedBooking, { id }) => {
      queryClient.setQueryData(queryKeys.bookings.detail(id), updatedBooking);
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
    },
  });
}

export function useCancelBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) => bookingsApi.cancel(id, reason),
    onSuccess: (updatedBooking, { id }) => {
      queryClient.setQueryData(queryKeys.bookings.detail(id), updatedBooking);
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
    },
  });
}

// ============================================
// Auth Hooks
// ============================================

export function useSendOTP() {
  return useMutation({
    mutationFn: (phone: string) => authApi.sendOTP(phone),
  });
}

export function useVerifyOTP() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ phone, otp }: { phone: string; otp: string }) => authApi.verifyOTP(phone, otp),
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.auth.profile, data.user);
    },
  });
}

export function useCompleteProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<User>) => authApi.completeProfile(data),
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.auth.profile, data.user);
    },
  });
}

export function useAuthProfile() {
  return useQuery({
    queryKey: queryKeys.auth.profile,
    queryFn: () => authApi.getProfile(),
    staleTime: 60000,
    retry: false,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<User>) => authApi.updateProfile(data),
    onSuccess: (user) => {
      queryClient.setQueryData(queryKeys.auth.profile, user);
    },
  });
}

export function useUploadDocument() {
  return useMutation({
    mutationFn: ({ type, file }: { type: string; file: File }) => authApi.uploadDocument(type, file),
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      queryClient.clear();
    },
  });
}

// ============================================
// User Hooks
// ============================================

export function useUser(id: string) {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => api.users.get(id),
    enabled: !!id,
    staleTime: 60000,
  });
}

export function useUserRating(id: string) {
  return useQuery({
    queryKey: queryKeys.users.rating(id),
    queryFn: () => api.users.getRating(id),
    enabled: !!id,
    staleTime: 60000,
  });
}

export function useRateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, data }: { userId: string; data: { rating: number; comment?: string; bookingId: string } }) => api.users.rate(userId, data),
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.rating(userId) });
    },
  });
}

// ============================================
// Payment Hooks
// ============================================

export function useCreatePaymentOrder() {
  return useMutation({
    mutationFn: (bookingId: string) => paymentsApi.createOrder(bookingId),
  });
}

export function useVerifyPayment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ orderId, paymentId, signature }: { orderId: string; paymentId: string; signature: string }) => paymentsApi.verifyPayment(orderId, paymentId, signature),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.payments.payouts() });
    },
  });
}

export function usePayouts(params?: SearchParams) {
  return useQuery({
    queryKey: queryKeys.payments.payouts(params),
    queryFn: () => paymentsApi.getPayouts(params),
    staleTime: 30000,
  });
}

export function useRequestPayout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (amount: number) => paymentsApi.requestPayout(amount),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.payments.payouts() });
    },
  });
}

export function useEscrowDetails(bookingId: string) {
  return useQuery({
    queryKey: queryKeys.payments.escrow(bookingId),
    queryFn: () => paymentsApi.getEscrowDetails(bookingId),
    enabled: !!bookingId,
    staleTime: 30000,
  });
}

// ============================================
// Notification Hooks
// ============================================

export function useNotifications(params?: SearchParams) {
  return useQuery({
    queryKey: queryKeys.notifications.list(params),
    queryFn: () => notificationsApi.list(params),
    staleTime: 30000,
  });
}

export function useUnreadNotificationCount() {
  return useQuery({
    queryKey: queryKeys.notifications.unreadCount,
    queryFn: () => notificationsApi.getUnreadCount(),
    staleTime: 30000,
    refetchInterval: 30000,
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notificationsApi.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.all });
    },
  });
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => notificationsApi.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.all });
    },
  });
}

// ============================================
// Dispute Hooks
// ============================================

export function useDisputes(params?: SearchParams) {
  return useQuery({
    queryKey: queryKeys.disputes.list(params),
    queryFn: () => disputesApi.list(params),
    staleTime: 30000,
  });
}

export function useDispute(id: string) {
  return useQuery({
    queryKey: queryKeys.disputes.detail(id),
    queryFn: () => disputesApi.get(id),
    enabled: !!id,
    staleTime: 30000,
  });
}

export function useCreateDispute() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Dispute>) => disputesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.disputes.all });
    },
  });
}

export function useAddDisputeEvidence() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, files }: { id: string; files: File[] }) => disputesApi.addEvidence(id, files),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.disputes.detail(id) });
    },
  });
}

export function useResolveDispute() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, resolution, decidedInFavorOf }: { id: string; resolution: string; decidedInFavorOf: 'customer' | 'owner' }) => disputesApi.resolve(id, resolution, decidedInFavorOf),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.disputes.detail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.disputes.all });
    },
  });
}

// ============================================
// Analytics Hooks
// ============================================

export function useDashboardStats() {
  return useQuery({
    queryKey: queryKeys.analytics.dashboard,
    queryFn: () => analyticsApi.getDashboardStats(),
    staleTime: 60000,
  });
}

export function useVehiclePerformance(vehicleId: string) {
  return useQuery({
    queryKey: queryKeys.analytics.vehicle(vehicleId),
    queryFn: () => analyticsApi.getVehiclePerformance(vehicleId),
    enabled: !!vehicleId,
    staleTime: 60000,
  });
}

export function useSitePerformance(siteId: string) {
  return useQuery({
    queryKey: queryKeys.analytics.site(siteId),
    queryFn: () => analyticsApi.getSitePerformance(siteId),
    enabled: !!siteId,
    staleTime: 60000,
  });
}