"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { mockLandlordProfile, mockLandlordReservations, mockLandlordRooms, mockManagedProperties } from "./data/landlordMockData";
import type { LandlordProfile, LandlordProfileUpdate, LandlordPropertyDraft, LandlordPropertyUpdate, LandlordReservation, LandlordRoom, ManagedProperty } from "./types";

interface LandlordPortalContextValue {
  landlord: LandlordProfile;
  managedProperties: ManagedProperty[];
  propertyEdits: Record<string, LandlordPropertyUpdate>;
  propertyDrafts: LandlordPropertyDraft[];
  rooms: LandlordRoom[];
  reservations: LandlordReservation[];
  updateProfile: (payload: LandlordProfileUpdate) => void;
  updateProperty: (propertyId: string, payload: LandlordPropertyUpdate) => void;
  createPropertyDraft: (payload: LandlordPropertyUpdate) => void;
}

const LandlordPortalContext = createContext<LandlordPortalContextValue | null>(null);

export function LandlordPortalProvider({ children }: { children: React.ReactNode }) {
  const [landlord, setLandlord] = useState(mockLandlordProfile);
  const [managedProperties] = useState(mockManagedProperties);
  const [propertyEdits, setPropertyEdits] = useState<Record<string, LandlordPropertyUpdate>>({});
  const [propertyDrafts, setPropertyDrafts] = useState<LandlordPropertyDraft[]>([]);
  const [rooms] = useState(mockLandlordRooms);
  const [reservations] = useState(mockLandlordReservations);

  const value = useMemo<LandlordPortalContextValue>(() => ({
    landlord,
    managedProperties,
    propertyEdits,
    propertyDrafts,
    rooms,
    reservations,
    updateProfile: (payload) => setLandlord((current) => ({ ...current, ...payload })),
    updateProperty: (propertyId, payload) => setPropertyEdits((current) => ({ ...current, [propertyId]: payload })),
    createPropertyDraft: (payload) => setPropertyDrafts((current) => [...current, { ...payload, propertyId: `draft-${Date.now()}`, status: "draft", createdAt: new Date().toISOString() }]),
  }), [landlord, managedProperties, propertyEdits, propertyDrafts, rooms, reservations]);

  return <LandlordPortalContext.Provider value={value}>{children}</LandlordPortalContext.Provider>;
}

export function useLandlordPortal() {
  const context = useContext(LandlordPortalContext);
  if (!context) throw new Error("useLandlordPortal must be used inside LandlordPortalProvider");
  return context;
}
