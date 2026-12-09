import { demoAccounts } from "@/features/auth/demoAuth";
import { properties } from "@/data/properties";
import type { AdminListingRecord, AdminUserRecord } from "../types";

export const mockAdminUsers: AdminUserRecord[] = demoAccounts.map(({ user }, index) => ({ id: user.id ?? `demo-user-${index + 1}`, firstName: user.firstName, lastName: user.lastName, email: user.email, mobileNumber: user.mobileNumber, role: user.role, status: "active", joinedAt: index === 0 ? "2026-10-01" : index === 1 ? "2026-10-12" : "2026-10-15" }));
export const mockAdminListings: AdminListingRecord[] = properties.map((property, index) => ({ propertyId: property.id, name: property.name, address: property.address, landlordName: "Mara Santos", status: index === 1 ? "pending-review" : index === 2 ? "draft" : index === 3 ? "rejected" : "approved", submittedAt: index === 2 ? undefined : "2026-11-18", rejectionReason: index === 3 ? "Please add clearer photos of the shared facilities." : undefined }));
