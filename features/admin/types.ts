import type { UserRole } from "@/features/auth/types";
import type { Property } from "@/types/property";

export type AdminUserStatus = "active" | "suspended";
export type AdminListingStatus = "approved" | "pending-review" | "rejected" | "draft";

export interface AdminUserRecord { id: string; firstName: string; lastName: string; email: string; mobileNumber: string; role: UserRole; status: AdminUserStatus; joinedAt: string; }
export interface AdminListingRecord { propertyId: Property["id"]; name: string; address: string; landlordName: string; status: AdminListingStatus; submittedAt?: string; rejectionReason?: string; }
