// ============================================
// IRONYARD - Zustand Store
// ============================================

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Vehicle,
  Site,
  Booking,
  User,
  VehicleType,
  VehicleStatus,
  BookingStatus,
  UserRole,
  VehicleFilters,
  BookingFilters,
  Notification,
  PaginatedResponse,
} from '@/types';

// ============================================
// MOCK DATA (Replace with API calls)
// ============================================
const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 'JCB-01',
    type: 'jcb',
    model: 'JCB 3DX Super',
    spec: '18.5 kN | 4.3m reach',
    ratePerHour: 1200,
    status: 'available',
    ownerId: 'OWNER-01',
    documents: {
      rc: { number: 'MH12AB1234', expiryDate: '2027-03-15', verified: true },
      insurance: { number: 'POL-789456', expiryDate: '2027-01-20', verified: true },
      puc: { number: 'PUC-112233', expiryDate: '2026-12-30', verified: true },
      fitness: { number: 'FIT-445566', expiryDate: '2027-06-10', verified: true },
      permit: { number: 'PRMT-778899', expiryDate: '2027-09-01', verified: true },
    },
    specs: { engineHP: 49, bucketCapacity: 0.3, reachHeight: 4.3, fuelType: 'diesel' },
    createdAt: '2026-01-15T10:00:00Z',
    updatedAt: '2026-11-20T14:30:00Z',
  },
  {
    id: 'JCB-02',
    type: 'jcb',
    model: 'JCB 4DX',
    spec: '22 kN | 5.1m reach',
    ratePerHour: 1450,
    status: 'busy',
    ownerId: 'OWNER-01',
    currentSiteId: 'SITE-A',
    documents: {
      rc: { number: 'MH12AB5678', expiryDate: '2027-05-20', verified: true },
      insurance: { number: 'POL-789457', expiryDate: '2027-02-15', verified: true },
      puc: { number: 'PUC-112234', expiryDate: '2026-12-30', verified: true },
      fitness: { number: 'FIT-445567', expiryDate: '2027-08-10', verified: true },
      permit: { number: 'PRMT-778890', expiryDate: '2027-11-01', verified: true },
    },
    specs: { engineHP: 55, bucketCapacity: 0.35, reachHeight: 5.1, fuelType: 'diesel' },
    createdAt: '2026-02-20T10:00:00Z',
    updatedAt: '2026-11-25T09:15:00Z',
  },
  {
    id: 'EXC-01',
    type: 'excavator',
    model: 'CAT 320D',
    spec: '20t | 0.9m³ bucket',
    ratePerHour: 1800,
    status: 'available',
    ownerId: 'OWNER-02',
    documents: {
      rc: { number: 'MH14CD1234', expiryDate: '2027-04-10', verified: true },
      insurance: { number: 'POL-789458', expiryDate: '2027-01-25', verified: true },
      puc: { number: 'PUC-112235', expiryDate: '2026-12-30', verified: true },
      fitness: { number: 'FIT-445568', expiryDate: '2027-07-15', verified: true },
      permit: { number: 'PRMT-778891', expiryDate: '2027-10-01', verified: true },
    },
    specs: { engineHP: 138, bucketCapacity: 0.9, liftCapacity: 20, fuelType: 'diesel' },
    createdAt: '2026-03-10T10:00:00Z',
    updatedAt: '2026-11-22T16:45:00Z',
  },
  {
    id: 'TRC-01',
    type: 'tractor',
    model: 'Mahindra 575 DI',
    spec: '45 HP | 8F+2R',
    ratePerHour: 650,
    status: 'available',
    ownerId: 'OWNER-03',
    documents: {
      rc: { number: 'MH16EF1234', expiryDate: '2027-06-01', verified: true },
      insurance: { number: 'POL-789459', expiryDate: '2027-03-10', verified: true },
      puc: { number: 'PUC-112236', expiryDate: '2026-12-30', verified: true },
      fitness: { number: 'FIT-445569', expiryDate: '2027-09-01', verified: true },
      permit: { number: 'PRMT-778892', expiryDate: '2027-12-01', verified: true },
    },
    specs: { engineHP: 45, transmission: '8F+2R', fuelType: 'diesel' },
    createdAt: '2026-04-05T10:00:00Z',
    updatedAt: '2026-11-18T11:20:00Z',
  },
  {
    id: 'LRY-01',
    type: 'lorry',
    model: 'Tata Signa 3523',
    spec: '35t GVW | 6x4',
    ratePerHour: 2200,
    status: 'available',
    ownerId: 'OWNER-04',
    documents: {
      rc: { number: 'MH18GH1234', expiryDate: '2027-02-28', verified: true },
      insurance: { number: 'POL-789460', expiryDate: '2027-01-30', verified: true },
      puc: { number: 'PUC-112237', expiryDate: '2026-12-30', verified: true },
      fitness: { number: 'FIT-445570', expiryDate: '2027-05-15', verified: true },
      permit: { number: 'PRMT-778893', expiryDate: '2027-08-01', verified: true },
    },
    specs: { gvw: 35, fuelType: 'diesel' },
    createdAt: '2026-05-12T10:00:00Z',
    updatedAt: '2026-11-24T08:00:00Z',
  },
  {
    id: 'TIP-01',
    type: 'tipper',
    model: 'Tata Prima 2528',
    spec: '25t | 14m³ body',
    ratePerHour: 1950,
    status: 'available',
    ownerId: 'OWNER-05',
    documents: {
      rc: { number: 'MH20IJ1234', expiryDate: '2027-07-15', verified: true },
      insurance: { number: 'POL-789461', expiryDate: '2027-04-20', verified: true },
      puc: { number: 'PUC-112238', expiryDate: '2026-12-30', verified: true },
      fitness: { number: 'FIT-445571', expiryDate: '2027-10-01', verified: true },
      permit: { number: 'PRMT-778894', expiryDate: '2028-01-01', verified: true },
    },
    specs: { gvw: 25, bodyVolume: 14, fuelType: 'diesel' },
    createdAt: '2026-06-20T10:00:00Z',
    updatedAt: '2026-11-26T13:10:00Z',
  },
  {
    id: 'CRN-01',
    type: 'crane',
    model: 'Tata 75T Hydraulic',
    spec: '75t | 38m boom',
    ratePerHour: 4500,
    status: 'available',
    ownerId: 'OWNER-06',
    documents: {
      rc: { number: 'MH22KL1234', expiryDate: '2027-03-30', verified: true },
      insurance: { number: 'POL-789462', expiryDate: '2027-02-28', verified: true },
      puc: { number: 'PUC-112239', expiryDate: '2026-12-30', verified: true },
      fitness: { number: 'FIT-445572', expiryDate: '2027-06-15', verified: true },
      permit: { number: 'PRMT-778895', expiryDate: '2027-09-01', verified: true },
    },
    specs: { liftCapacity: 75, boomLength: 38, fuelType: 'diesel' },
    createdAt: '2026-07-01T10:00:00Z',
    updatedAt: '2026-11-28T10:30:00Z',
  },
];

const MOCK_SITES: Site[] = [
  {
    id: 'SITE-A',
    name: 'Metro Station Plot - Andheri',
    description: 'Underground metro station construction - Phase 2 excavation',
    address: 'Andheri East, Mumbai, Maharashtra 400069',
    coordinates: { latitude: 19.1197, longitude: 72.8464 },
    geofenceRadius: 200,
    active: true,
    customerId: 'CUST-01',
    activeVehicles: ['JCB-02'],
    type: 'construction',
    status: 'active',
    images: ['https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800'],
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400069',
    managerName: 'Suresh Patil',
    managerId: 'MGR-01',
    contactPerson: 'Suresh Patil',
    contactPhone: '+91 98765 43211',
    geofenceEnabled: true,
    activeVehiclesCount: 1,
    totalBookings: 12,
    areaSqFt: 50000,
    safetyScore: 95,
    requiredEquipment: [
      { type: 'jcb', quantity: 2, durationDays: 30, shiftHours: 8, operatorRequired: true, specifications: '450+ HP, 1.2m³ bucket' },
      { type: 'excavator', quantity: 1, durationDays: 20, shiftHours: 8, operatorRequired: true, specifications: '30t class, 10m reach' },
      { type: 'tipper', quantity: 3, durationDays: 30, shiftHours: 8, operatorRequired: true, specifications: '25t GVW, 14m³ body' },
    ],
    ppeRequired: true,
    permits: ['BMC-CC-2026-001', 'MMRDA-ENV-2026-002'],
    hazards: ['Deep Excavation', 'Heavy Traffic'],
    firstAidAvailable: true,
    notes: 'Night shifts require additional lighting permits',
    createdAt: '2026-08-01T10:00:00Z',
    updatedAt: '2026-11-20T14:30:00Z',
  },
  {
    id: 'SITE-B',
    name: 'Highway Expansion NH-48 Km 42',
    description: 'National highway widening project - earthwork and subgrade',
    address: 'NH-48, Km 42, Pune-Bangalore Highway',
    coordinates: { latitude: 18.5204, longitude: 73.8567 },
    geofenceRadius: 500,
    active: true,
    customerId: 'CUST-02',
    activeVehicles: [],
    type: 'roadwork',
    status: 'active',
    images: ['https://images.unsplash.com/photo-1504217651624-3c1a1c4d4d4c?w=800'],
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411001',
    managerName: 'Ramesh Joshi',
    managerId: 'MGR-02',
    contactPerson: 'Ramesh Joshi',
    contactPhone: '+91 98765 43212',
    geofenceEnabled: true,
    activeVehiclesCount: 0,
    totalBookings: 8,
    areaSqFt: 120000,
    safetyScore: 88,
    requiredEquipment: [
      { type: 'tractor', quantity: 2, durationDays: 15, shiftHours: 8, operatorRequired: true, specifications: '50+ HP, 4WD' },
      { type: 'tipper', quantity: 4, durationDays: 20, shiftHours: 12, operatorRequired: true, specifications: '18t GVW, 10m³ body' },
      { type: 'roller', quantity: 1, durationDays: 10, shiftHours: 8, operatorRequired: true, specifications: '10t tandem roller' },
    ],
    ppeRequired: true,
    permits: ['NHAI-CC-2026-003', 'MORTH-ENV-2026-004'],
    hazards: ['Live Traffic', 'Dust', 'Noise'],
    firstAidAvailable: true,
    notes: 'Coordinate with NHAI traffic management',
    createdAt: '2026-09-15T10:00:00Z',
    updatedAt: '2026-11-22T09:15:00Z',
  },
  {
    id: 'SITE-C',
    name: 'Agri Land Prep - Nashik Sector 7',
    description: 'Pre-monsoon land preparation for grape vineyard',
    address: 'Sector 7, Nashik, Maharashtra 422001',
    coordinates: { latitude: 19.9975, longitude: 73.7898 },
    geofenceRadius: 300,
    active: true,
    customerId: 'CUST-03',
    activeVehicles: [],
    type: 'agriculture',
    status: 'active',
    images: ['https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800'],
    city: 'Nashik',
    state: 'Maharashtra',
    pincode: '422001',
    managerName: 'Vikram Deshmukh',
    managerId: 'MGR-03',
    contactPerson: 'Vikram Deshmukh',
    contactPhone: '+91 98765 43213',
    geofenceEnabled: true,
    activeVehiclesCount: 0,
    totalBookings: 5,
    areaSqFt: 200000,
    safetyScore: 92,
    requiredEquipment: [
      { type: 'tractor', quantity: 1, durationDays: 7, shiftHours: 8, operatorRequired: true, specifications: '45+ HP, orchard tires' },
      { type: 'tractor', quantity: 1, durationDays: 3, shiftHours: 6, operatorRequired: true, specifications: '60+ HP, sprayer attachment' },
    ],
    ppeRequired: false,
    permits: ['DIST-AGRI-2026-001'],
    hazards: ['Uneven Terrain', 'Irrigation Channels'],
    firstAidAvailable: true,
    notes: 'Organic certification - no chemical equipment',
    createdAt: '2026-10-01T10:00:00Z',
    updatedAt: '2026-11-18T11:20:00Z',
  },
  {
    id: 'SITE-D',
    name: 'Commercial Tower Foundation - BKC',
    description: '50-storey commercial tower - piling and foundation work',
    address: 'Bandra Kurla Complex, Mumbai, Maharashtra 400051',
    coordinates: { latitude: 19.0691, longitude: 72.8687 },
    geofenceRadius: 150,
    active: true,
    customerId: 'CUST-04',
    activeVehicles: [],
    type: 'construction',
    status: 'active',
    images: ['https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800'],
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400051',
    managerName: 'Arjun Mehta',
    managerId: 'MGR-04',
    contactPerson: 'Arjun Mehta',
    contactPhone: '+91 98765 43214',
    geofenceEnabled: true,
    activeVehiclesCount: 0,
    totalBookings: 3,
    areaSqFt: 8000,
    safetyScore: 97,
    requiredEquipment: [
      { type: 'crane', quantity: 1, durationDays: 45, shiftHours: 12, operatorRequired: true, specifications: '75t mobile crane, 40m boom' },
      { type: 'piling_rig', quantity: 1, durationDays: 30, shiftHours: 10, operatorRequired: true, specifications: 'Rotary piling rig, 1.2m dia' },
      { type: 'concrete_pump', quantity: 1, durationDays: 20, shiftHours: 8, operatorRequired: true, specifications: '50m boom pump, 150m³/hr' },
    ],
    ppeRequired: true,
    permits: ['MCGM-CC-2026-005', 'MMRDA-STR-2026-006'],
    hazards: ['Deep Piling', 'High Rise', 'Concrete Pouring'],
    firstAidAvailable: true,
    notes: 'Strict noise limits after 10 PM. All operators must have valid rigging certs.',
    createdAt: '2026-11-01T10:00:00Z',
    updatedAt: '2026-11-25T16:45:00Z',
  },
];

const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'BKG-001',
    vehicleId: 'JCB-02',
    siteId: 'SITE-A',
    customerId: 'CUST-01',
    ownerId: 'OWNER-01',
    status: 'active',
    startTime: '2026-12-11T08:00:00Z',
    endTime: '2026-12-11T16:00:00Z',
    actualStartTime: '2026-12-11T08:05:00Z',
    durationHours: 8,
    ratePerHour: 1450,
    totalAmount: 11600,
    platformFee: 1160,
    ownerPayout: 10440,
    createdAt: '2026-12-10T14:00:00Z',
    updatedAt: '2026-12-11T08:05:00Z',
  },
  {
    id: 'BKG-002',
    vehicleId: 'EXC-01',
    siteId: 'SITE-B',
    customerId: 'CUST-02',
    ownerId: 'OWNER-02',
    status: 'confirmed',
    startTime: '2026-12-12T07:00:00Z',
    endTime: '2026-12-12T19:00:00Z',
    durationHours: 12,
    ratePerHour: 1800,
    totalAmount: 21600,
    platformFee: 2160,
    ownerPayout: 19440,
    createdAt: '2026-12-10T16:30:00Z',
    updatedAt: '2026-12-10T16:30:00Z',
  },
  {
    id: 'BKG-003',
    vehicleId: 'TRC-01',
    siteId: 'SITE-C',
    customerId: 'CUST-03',
    ownerId: 'OWNER-03',
    status: 'completed',
    startTime: '2026-12-09T06:00:00Z',
    endTime: '2026-12-09T14:00:00Z',
    actualStartTime: '2026-12-09T06:10:00Z',
    actualEndTime: '2026-12-09T14:05:00Z',
    durationHours: 8,
    ratePerHour: 650,
    totalAmount: 5200,
    platformFee: 520,
    ownerPayout: 4680,
    createdAt: '2026-12-08T10:00:00Z',
    updatedAt: '2026-12-09T14:05:00Z',
  },
];

const MOCK_USER: User = {
  id: 'CUST-01',
  phone: '+91 98765 43210',
  email: 'contractor@buildtech.in',
  name: 'Rajesh Kumar',
  role: 'customer',
  verified: true,
  kycStatus: 'verified',
  rating: 4.8,
  totalRatings: 47,
  createdAt: '2026-01-15T10:00:00Z',
  updatedAt: '2026-11-20T14:30:00Z',
};

// ============================================
// VEHICLE STORE
// ============================================
interface VehicleState {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  filters: VehicleFilters;
  isLoading: boolean;
  error: string | null;

  // Actions
  setVehicles: (vehicles: Vehicle[]) => void;
  setSelectedVehicle: (vehicle: Vehicle | null) => void;
  setFilters: (filters: Partial<VehicleFilters>) => void;
  clearFilters: () => void;
  getFilteredVehicles: () => Vehicle[];
  getVehicleById: (id: string) => Vehicle | undefined;
  getAvailableVehicles: () => Vehicle[];
  getVehiclesByType: (type: VehicleType) => Vehicle[];
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useVehicleStore = create<VehicleState>()(
  persist(
    (set, get) => ({
      vehicles: MOCK_VEHICLES,
      selectedVehicle: null,
      filters: {},
      isLoading: false,
      error: null,

      setVehicles: (vehicles) => set({ vehicles }),
      setSelectedVehicle: (vehicle) => set({ selectedVehicle: vehicle }),
      setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
      clearFilters: () => set({ filters: {} }),
      getFilteredVehicles: () => {
        const { vehicles, filters } = get();
        return vehicles.filter((v) => {
          if (filters.type && filters.type.length && !filters.type.includes(v.type)) return false;
          if (filters.status && filters.status.length && !filters.status.includes(v.status)) return false;
          if (filters.minRate !== undefined && v.ratePerHour < filters.minRate) return false;
          if (filters.maxRate !== undefined && v.ratePerHour > filters.maxRate) return false;
          return true;
        });
      },
      getVehicleById: (id) => get().vehicles.find((v) => v.id === id),
      getAvailableVehicles: () => get().vehicles.filter((v) => v.status === 'available'),
      getVehiclesByType: (type) => get().vehicles.filter((v) => v.type === type),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'vehicle-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ filters: state.filters }),
    }
  )
);

// ============================================
// SITE STORE
// ============================================
interface SiteState {
  sites: Site[];
  selectedSite: Site | null;
  nearbySites: Site[];
  isLoading: boolean;

  setSites: (sites: Site[]) => void;
  setSelectedSite: (site: Site | null) => void;
  setNearbySites: (sites: Site[]) => void;
  getSiteById: (id: string) => Site | undefined;
  getVehiclesAtSite: (id: string) => Vehicle[];
  getActiveSites: () => Site[];
  setLoading: (loading: boolean) => void;
}

export const useSiteStore = create<SiteState>()(
  persist(
    (set, get) => ({
      sites: MOCK_SITES,
      selectedSite: null,
      nearbySites: [],
      isLoading: false,

      setSites: (sites) => set({ sites }),
      setSelectedSite: (site) => set({ selectedSite: site }),
      setNearbySites: (sites) => set({ nearbySites: sites }),
      getSiteById: (id) => get().sites.find((s) => s.id === id),
      getVehiclesAtSite: (id) => {
        const vehicles = useVehicleStore.getState().vehicles;
        return vehicles.filter((v) => v.currentSiteId === id);
      },
      getActiveSites: () => get().sites.filter((s) => s.active),
      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'site-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({}),
    }
  )
);

// ============================================
// BOOKING STORE
// ============================================
interface BookingState {
  bookings: Booking[];
  activeBooking: Booking | null;
  filters: BookingFilters;
  isLoading: boolean;

  setBookings: (bookings: Booking[]) => void;
  addBooking: (booking: Booking) => void;
  updateBooking: (id: string, updates: Partial<Booking>) => void;
  setActiveBooking: (booking: Booking | null) => void;
  setFilters: (filters: Partial<BookingFilters>) => void;
  clearFilters: () => void;
  getFilteredBookings: () => Booking[];
  getBookingById: (id: string) => Booking | undefined;
  getActiveBookings: () => Booking[];
  getUpcomingBookings: () => Booking[];
  getPastBookings: () => Booking[];
  setLoading: (loading: boolean) => void;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      bookings: MOCK_BOOKINGS,
      activeBooking: null,
      filters: {},
      isLoading: false,

      setBookings: (bookings) => set({ bookings }),
      addBooking: (booking) => set((state) => ({ bookings: [booking, ...state.bookings] })),
      updateBooking: (id, updates) =>
        set((state) => ({
          bookings: state.bookings.map((b) => (b.id === id ? { ...b, ...updates } : b)),
        })),
      setActiveBooking: (booking) => set({ activeBooking: booking }),
      setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
      clearFilters: () => set({ filters: {} }),
      getFilteredBookings: () => {
        const { bookings, filters } = get();
        return bookings.filter((b) => {
          if (filters.status && filters.status.length && !filters.status.includes(b.status)) return false;
          if (filters.vehicleId && b.vehicleId !== filters.vehicleId) return false;
          if (filters.siteId && b.siteId !== filters.siteId) return false;
          if (filters.dateFrom && b.startTime < filters.dateFrom) return false;
          if (filters.dateTo && b.startTime > filters.dateTo) return false;
          return true;
        });
      },
      getBookingById: (id) => get().bookings.find((b) => b.id === id),
      getActiveBookings: () => get().bookings.filter((b) => b.status === 'active' || b.status === 'confirmed'),
      getUpcomingBookings: () => {
        const now = new Date().toISOString();
        return get().bookings.filter((b) => (b.status === 'confirmed' || b.status === 'pending') && b.startTime > now);
      },
      getPastBookings: () => {
        const now = new Date().toISOString();
        return get().bookings.filter((b) => b.status === 'completed' || b.status === 'cancelled' || b.endTime < now);
      },
      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'booking-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ filters: state.filters }),
    }
  )
);

// ============================================
// AUTH / USER STORE
// ============================================
interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  setUser: (user: User | null) => void;
  setTokens: (token: string, refreshToken: string) => void;
  clearAuth: () => void;
  setLoading: (loading: boolean) => void;
  updateUser: (updates: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: MOCK_USER,
      token: 'mock-jwt-token',
      refreshToken: 'mock-refresh-token',
      isAuthenticated: true,
      isLoading: false,

      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setTokens: (token, refreshToken) => set({ token, refreshToken }),
      clearAuth: () => set({ user: null, token: null, refreshToken: null, isAuthenticated: false }),
      setLoading: (isLoading) => set({ isLoading }),
      updateUser: (updates) => set((state) => ({ user: state.user ? { ...state.user, ...updates } : null })),
    }),
    {
      name: 'auth-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ user: state.user, token: state.token, refreshToken: state.refreshToken, isAuthenticated: state.isAuthenticated }),
    }
  )
);

// ============================================
// NOTIFICATION STORE
// ============================================
interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;

  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  setLoading: (loading: boolean) => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: [
        {
          id: 'NOTIF-001',
          userId: 'CUST-01',
          type: 'booking_confirmed',
          title: 'Booking Confirmed',
          body: 'Your JCB 4DX booking for Metro Station Plot is confirmed for Dec 11, 8:00 AM',
          data: { bookingId: 'BKG-001' },
          read: false,
          createdAt: '2026-12-10T14:05:00Z',
        },
        {
          id: 'NOTIF-002',
          userId: 'CUST-01',
          type: 'booking_started',
          title: 'Shift Started',
          body: 'JCB 4DX has started work at Metro Station Plot',
          data: { bookingId: 'BKG-001' },
          read: false,
          createdAt: '2026-12-11T08:05:00Z',
        },
      ],
      unreadCount: 2,
      isLoading: false,

      setNotifications: (notifications) => set({ notifications, unreadCount: notifications.filter((n) => !n.read).length }),
      addNotification: (notification) =>
        set((state) => ({
          notifications: [notification, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        })),
      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
          unreadCount: Math.max(0, state.unreadCount - 1),
        })),
      markAllAsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
          unreadCount: 0,
        })),
      removeNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
          unreadCount: state.notifications.find((n) => n.id === id && !n.read) ? state.unreadCount - 1 : state.unreadCount,
        })),
      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'notification-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ notifications: state.notifications.slice(0, 50) }),
    }
  )
);

// ============================================
// UI STORE (Global UI State)
// ============================================
interface UIState {
  sidebarOpen: boolean;
  modalStack: string[];
  toastQueue: Array<{ id: string; message: string; type: 'success' | 'error' | 'warning' | 'info' }>;
  theme: 'light' | 'dark' | 'system';

  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  pushModal: (modalId: string) => void;
  popModal: () => void;
  clearModals: () => void;
  addToast: (toast: Omit<UIState['toastQueue'][0], 'id'>) => void;
  removeToast: (id: string) => void;
  setTheme: (theme: UIState['theme']) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      sidebarOpen: false,
      modalStack: [],
      toastQueue: [],
      theme: 'system',

      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      pushModal: (modalId) => set((state) => ({ modalStack: [...state.modalStack, modalId] })),
      popModal: () => set((state) => ({ modalStack: state.modalStack.slice(0, -1) })),
      clearModals: () => set({ modalStack: [] }),
      addToast: (toast) => {
        const id = `toast-${Date.now()}`;
        set((state) => ({ toastQueue: [...state.toastQueue, { ...toast, id }] }));
        // Auto-remove after 4 seconds
        setTimeout(() => get().removeToast(id), 4000);
      },
      removeToast: (id) => set((state) => ({ toastQueue: state.toastQueue.filter((t) => t.id !== id) })),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'ui-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ theme: state.theme, sidebarOpen: state.sidebarOpen }),
    }
  )
);