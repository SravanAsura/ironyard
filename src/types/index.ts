// ============================================
// IRONYARD - Type Definitions
// ============================================

export type VehicleType = 'jcb' | 'excavator' | 'tractor' | 'lorry' | 'tipper' | 'crane' | 'piling_rig' | 'concrete_pump';

export type VehicleStatus = 'available' | 'busy' | 'maintenance' | 'offline';

export type BookingStatus = 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled' | 'disputed';

export type UserRole = 'customer' | 'owner' | 'operator' | 'admin';

export type DisputeReason =
  | 'equipment_not_as_described'
  | 'operator_issue'
  | 'late_arrival'
  | 'early_departure'
  | 'damage_dispute'
  | 'billing_dispute'
  | 'safety_violation'
  | 'other';

export interface Vehicle {
  id: string;
  type: VehicleType;
  model: string;
  spec: string;
  ratePerHour: number;
  status: VehicleStatus;
  ownerId: string;
  operatorId?: string;
  currentSiteId?: string;
  rating?: number;
  location?: {
    latitude: number;
    longitude: number;
    updatedAt: string;
  };
  lng?: number;
  year?: number;
  operatorIncluded?: boolean;
  capacity?: number; // tons
  fuelType?: 'diesel' | 'cng' | 'electric';
  features?: string[];
  images?: string[];
  make?: string;
  ownerName?: string;
  ownerRating?: number;
  ownerReviews?: { id: string; rating: number; comment: string; createdAt: string }[];
  currentLocation?: {
    latitude: number;
    longitude: number;
    updatedAt: string;
  };
  documents: VehicleDocuments;
  specs: VehicleSpecs;
  createdAt: string;
  updatedAt: string;
}

export interface VehicleDocuments {
  rc: DocumentInfo;
  insurance: DocumentInfo;
  puc: DocumentInfo;
  fitness: DocumentInfo;
  permit: DocumentInfo;
}

export interface DocumentInfo {
  number: string;
  expiryDate: string;
  verified: boolean;
  verifiedAt?: string;
  fileUrl?: string;
}

export interface VehicleSpecs {
  engineHP?: number;
  bucketCapacity?: number; // m³
  reachHeight?: number; // meters
  gvw?: number; // tons
  bodyVolume?: number; // m³
  boomLength?: number; // meters
  liftCapacity?: number; // tons
  transmission?: string;
  fuelType: 'diesel' | 'cng' | 'electric';
}

export interface EquipmentRequirement {
  type: string;
  quantity: number;
  durationDays: number;
  shiftHours: number;
  operatorRequired: boolean;
  specifications?: string;
}

export interface Site {
  id: string;
  name: string;
  description?: string;
  address: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  geofenceRadius: number; // meters
  active: boolean;
  customerId: string;
  activeVehicles: string[];
  type?: string;
  status?: string;
  images?: string[];
  city?: string;
  state?: string;
  pincode?: string;
  managerName?: string;
  managerId?: string;
  contactPerson?: string;
  contactPhone?: string;
  geofenceEnabled?: boolean;
  activeVehiclesCount?: number;
  totalBookings?: number;
  areaSqFt?: number;
  safetyScore?: number;
  requiredEquipment?: EquipmentRequirement[];
  ppeRequired?: boolean;
  permits?: string[];
  hazards?: string[];
  firstAidAvailable?: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  vehicleId: string;
  siteId: string;
  customerId: string;
  ownerId: string;
  operatorId?: string;
  status: BookingStatus;
  startTime: string;
  endTime: string;
  actualStartTime?: string;
  actualEndTime?: string;
  confirmedAt?: string;
  durationHours: number;
  ratePerHour: number;
  totalAmount: number;
  platformFee: number;
  ownerPayout: number;
  operatorIncluded?: boolean;
  fuelCharges?: number;
  idleCharges?: number;
  checkInPhoto?: string;
  checkOutPhoto?: string;
  checkInLocation?: { latitude: number; longitude: number };
  checkOutLocation?: { latitude: number; longitude: number };
  checkInTime?: string;
  checkOutTime?: string;
  photos?: string[];
  notes?: string;
  workOrder?: WorkOrder;
  rating?: Rating;
  dispute?: Dispute;
  createdAt: string;
  updatedAt: string;
}

export interface WorkOrder {
  id: string;
  bookingId: string;
  tasks: WorkOrderTask[];
  startSignature?: string;
  endSignature?: string;
  operatorNotes?: string;
  customerNotes?: string;
  fuelUsed?: number; // liters
  idleHours?: number;
  completedAt?: string;
}

export interface WorkOrderTask {
  id: string;
  description: string;
  completed: boolean;
  completedAt?: string;
  photoUrl?: string;
}

export interface Rating {
  id: string;
  bookingId: string;
  fromUserId: string;
  toUserId: string;
  score: number; // 1-5
  comment?: string;
  categories: {
    punctuality: number;
    equipmentCondition: number;
    operatorSkill: number;
    communication: number;
  };
  createdAt: string;
}

export interface Dispute {
  id: string;
  bookingId: string;
  raisedBy: string;
  reason: string;
  description: string;
  status: 'open' | 'under_review' | 'resolved' | 'rejected';
  resolution?: string;
  resolvedAt?: string;
  createdAt: string;
}

export interface User {
  id: string;
  phone: string;
  email?: string;
  name: string;
  role: UserRole;
  avatar?: string;
  verified: boolean;
  kycStatus: 'pending' | 'verified' | 'rejected';
  kycDocuments?: KYCDocuments;
  bankDetails?: BankDetails;
  rating: number;
  totalRatings: number;
  createdAt: string;
  updatedAt: string;
}

export interface KYCDocuments {
  aadhaar?: DocumentInfo;
  pan?: DocumentInfo;
  drivingLicense?: DocumentInfo;
  operatorLicense?: DocumentInfo;
  policeVerification?: DocumentInfo;
}

export interface BankDetails {
  accountNumber: string;
  ifsc: string;
  accountHolderName: string;
  bankName: string;
  verified: boolean;
}

export interface Payout {
  id: string;
  ownerId: string;
  bookings: string[];
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  initiatedAt: string;
  requestedAt?: string;
  processedAt?: string;
  settledAt?: string;
  utr?: string;
  failureReason?: string;
  bankAccount?: {
    accountNumber: string;
    ifsc: string;
    accountHolderName: string;
    bankName: string;
    name: string;
  };
  listHeader?: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Search/Filters
export interface VehicleFilters {
  type?: VehicleType[];
  status?: VehicleStatus[];
  minRate?: number;
  maxRate?: number;
  location?: { latitude: number; longitude: number; radiusKm: number };
  specs?: Partial<VehicleSpecs>;
}

export interface BookingFilters {
  status?: BookingStatus[];
  vehicleId?: string;
  siteId?: string;
  customerId?: string;
  ownerId?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface SearchParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Real-time types
export interface VehicleLocationUpdate {
  vehicleId: string;
  latitude: number;
  longitude: number;
  heading?: number;
  speed?: number;
  timestamp: string;
}

export interface BookingStatusUpdate {
  bookingId: string;
  status: BookingStatus;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

// Notification
export interface Notification {
  id: string;
  userId: string;
  type: 'booking_request' | 'booking_confirmed' | 'booking_started' | 'booking_completed' | 'payout' | 'document_expiry' | 'rating' | 'dispute' | 'system';
  title: string;
  body: string;
  data?: Record<string, unknown>;
  read: boolean;
  createdAt: string;
}

// Ionicons type - accepts string for flexibility
// At runtime, any valid Ionicon name will work
export type IonIconName = string;

export type PayoutStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';

// Constants
export const VEHICLE_TYPE_LABELS: Record<VehicleType, string> = {
  jcb: 'JCB / Backhoe',
  excavator: 'Excavator',
  tractor: 'Tractor',
  lorry: 'Lorry / Truck',
  tipper: 'Tipper',
  crane: 'Crane',
  piling_rig: 'Piling Rig',
  concrete_pump: 'Concrete Pump',
};

export const VEHICLE_TYPE_ICONS: Record<VehicleType, string> = {
  jcb: '🚜',
  excavator: '⛏️',
  tractor: '🚜',
  lorry: '🚛',
  tipper: '🚚',
  crane: '🏗️',
  piling_rig: '🏗️',
  concrete_pump: '🏗️',
};

export const STATUS_LABELS: Record<VehicleStatus | BookingStatus, string> = {
  available: 'Available',
  busy: 'On Shift',
  maintenance: 'Maintenance',
  offline: 'Offline',
  pending: 'Pending',
  confirmed: 'Confirmed',
  active: 'Active',
  completed: 'Completed',
  cancelled: 'Cancelled',
  disputed: 'Disputed',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  customer: 'Customer',
  owner: 'Fleet Owner',
  operator: 'Operator',
  admin: 'Admin',
};