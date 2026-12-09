import type { BathroomType, GenderPolicy, Property, RoomType, UtilityInclusion } from "@/types/property";

export type LandlordVerificationStatus = "draft" | "pending-review" | "approved" | "rejected";
export type LandlordRoomStatus = "available" | "full" | "unavailable";
export type LandlordReservationStatus = "pending" | "approved" | "declined" | "cancelled";

export interface LandlordProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  businessName?: string;
  verificationStatus: LandlordVerificationStatus;
  avatarUrl?: string;
  createdAt: string;
}

export interface ManagedProperty {
  propertyId: Property["id"];
  status: LandlordVerificationStatus;
  submittedAt?: string;
  reviewedAt?: string;
  rejectionReason?: string;
  lastUpdatedAt: string;
}

export interface LandlordPropertyDraft extends LandlordPropertyUpdate {
  propertyId: string;
  status: "draft";
  createdAt: string;
}

export interface LandlordRoom {
  id: string;
  propertyId: Property["id"];
  name: string;
  type: RoomType;
  monthlyPrice: number;
  capacity: number;
  occupiedUnits: number;
  availableUnits: number;
  genderPolicy: GenderPolicy;
  furnished: boolean;
  floorAreaSqm: number;
  bedCount: number;
  bathroom: BathroomType;
  airConditioned: boolean;
  utilityInclusions: UtilityInclusion[];
  description: string;
  status: LandlordRoomStatus;
  amenities: string[];
  updatedAt: string;
}

export interface PropertyImage {
  id: string;
  propertyId: Property["id"];
  src: string;
  alt: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface LandlordImageDraft extends PropertyImage {
  roomId?: string;
  fileName?: string;
  fileSize?: number;
  isTemporary: boolean;
}

export interface LandlordReservation {
  id: string;
  reference: string;
  propertyId: Property["id"];
  roomId: string;
  tenantName: string;
  tenantEmail: string;
  tenantMobileNumber: string;
  moveInDate: string;
  occupants: number;
  monthlyPrice: number;
  message: string;
  requestedAt: string;
  status: LandlordReservationStatus;
  landlordResponse?: string;
  respondedAt?: string;
}

export interface LandlordDashboardStatistics {
  totalProperties: number;
  approvedProperties: number;
  availableRooms: number;
  occupiedRooms: number;
  pendingReservations: number;
}

export interface LandlordPropertyUpdate {
  name: string;
  address: string;
  description: string;
  monthlyFrom: number;
  amenities: string[];
  houseRules: string[];
  latitude?: number;
  longitude?: number;
  locationAccuracy?: number;
}

export interface LandlordRoomUpdate {
  name: string;
  type: RoomType;
  monthlyPrice: number;
  capacity: number;
  occupiedUnits: number;
  genderPolicy: GenderPolicy;
  furnished: boolean;
  amenities: string[];
  floorAreaSqm: number;
  bedCount: number;
  bathroom: BathroomType;
  airConditioned: boolean;
  utilityInclusions: UtilityInclusion[];
  description: string;
}

export interface LandlordProfileUpdate {
  firstName: string;
  lastName: string;
  mobileNumber: string;
  businessName?: string;
  avatarUrl?: string;
}

export interface LandlordServiceResult {
  success: boolean;
  message: string;
}
