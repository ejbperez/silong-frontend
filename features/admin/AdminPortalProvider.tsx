"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { mockAdminListings, mockAdminUsers } from "./data/adminMockData";
import type { AdminListingRecord, AdminListingStatus, AdminUserRecord, AdminUserStatus } from "./types";

interface AdminPortalContextValue { users: AdminUserRecord[]; listings: AdminListingRecord[]; setUserStatus: (userId: string, status: AdminUserStatus) => void; reviewListing: (propertyId: string, status: Extract<AdminListingStatus, "approved" | "rejected">) => void; }
const AdminPortalContext = createContext<AdminPortalContextValue | null>(null);

export function AdminPortalProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState(mockAdminUsers);
  const [listings, setListings] = useState(mockAdminListings);
  const value = useMemo<AdminPortalContextValue>(() => ({ users, listings, setUserStatus: (userId, status) => setUsers((current) => current.map((user) => user.id === userId ? { ...user, status } : user)), reviewListing: (propertyId, status) => setListings((current) => current.map((listing) => listing.propertyId === propertyId ? { ...listing, status } : listing)) }), [users, listings]);
  return <AdminPortalContext.Provider value={value}>{children}</AdminPortalContext.Provider>;
}

export function useAdminPortal() { const context = useContext(AdminPortalContext); if (!context) throw new Error("useAdminPortal must be used inside AdminPortalProvider"); return context; }
