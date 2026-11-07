"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { mockLandlordProfile, mockLandlordReservations, mockLandlordRooms, mockManagedProperties } from "./data/landlordMockData";
import type { LandlordProfile, LandlordProfileUpdate, LandlordReservation, LandlordRoom, ManagedProperty } from "./types";

interface LandlordPortalContextValue {
  landlord: LandlordProfile;
  managedProperties: ManagedProperty[];
  rooms: LandlordRoom[];
  reservations: LandlordReservation[];
  updateProfile: (payload: LandlordProfileUpdate) => void;
}

const LandlordPortalContext = createContext<LandlordPortalContextValue | null>(null);

export function LandlordPortalProvider({ children }: { children: React.ReactNode }) {
  const [landlord, setLandlord] = useState(mockLandlordProfile);
  const [managedProperties] = useState(mockManagedProperties);
  const [rooms] = useState(mockLandlordRooms);
  const [reservations] = useState(mockLandlordReservations);

  const value = useMemo<LandlordPortalContextValue>(() => ({
    landlord,
    managedProperties,
    rooms,
    reservations,
    updateProfile: (payload) => setLandlord((current) => ({ ...current, ...payload })),
  }), [landlord, managedProperties, rooms, reservations]);

  return <LandlordPortalContext.Provider value={value}>{children}</LandlordPortalContext.Provider>;
}

export function useLandlordPortal() {
  const context = useContext(LandlordPortalContext);
  if (!context) throw new Error("useLandlordPortal must be used inside LandlordPortalProvider");
  return context;
}
