"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { mockLandlordProfile, mockLandlordReservations, mockLandlordRooms, mockManagedProperties, mockPropertyImages } from "./data/landlordMockData";
import { respondToLandlordReservation } from "./reservationActions";
import type { LandlordImageDraft, LandlordProfile, LandlordProfileUpdate, LandlordPropertyDraft, LandlordPropertyUpdate, LandlordReservation, LandlordReservationStatus, LandlordRoom, LandlordRoomUpdate, ManagedProperty, LandlordServiceResult } from "./types";

interface LandlordPortalContextValue {
  landlord: LandlordProfile;
  managedProperties: ManagedProperty[];
  propertyEdits: Record<string, LandlordPropertyUpdate>;
  propertyDrafts: LandlordPropertyDraft[];
  rooms: LandlordRoom[];
  propertyImages: Record<string, LandlordImageDraft[]>;
  roomImages: Record<string, LandlordImageDraft[]>;
  reservations: LandlordReservation[];
  respondToReservation: (reservationId: string, decision: Extract<LandlordReservationStatus, "approved" | "declined">, response: string) => LandlordServiceResult;
  updateProfile: (payload: LandlordProfileUpdate) => void;
  updateProperty: (propertyId: string, payload: LandlordPropertyUpdate) => void;
  createPropertyDraft: (payload: LandlordPropertyUpdate) => string;
  addRoom: (propertyId: string, payload: LandlordRoomUpdate) => string;
  updateRoom: (roomId: string, payload: LandlordRoomUpdate) => void;
  archiveRoom: (roomId: string) => void;
  addPropertyImages: (propertyId: string, images: LandlordImageDraft[]) => void;
  removePropertyImage: (propertyId: string, imageId: string) => void;
  reorderPropertyImages: (propertyId: string, imageIds: string[]) => void;
  setPrimaryPropertyImage: (propertyId: string, imageId: string) => void;
  addRoomImages: (roomId: string, images: LandlordImageDraft[]) => void;
  removeRoomImage: (roomId: string, imageId: string) => void;
  reorderRoomImages: (roomId: string, imageIds: string[]) => void;
  setPrimaryRoomImage: (roomId: string, imageId: string) => void;
}

const LandlordPortalContext = createContext<LandlordPortalContextValue | null>(null);

export function LandlordPortalProvider({ children }: { children: React.ReactNode }) {
  const [landlord, setLandlord] = useState(mockLandlordProfile);
  const [managedProperties] = useState(mockManagedProperties);
  const [propertyEdits, setPropertyEdits] = useState<Record<string, LandlordPropertyUpdate>>({});
  const [propertyDrafts, setPropertyDrafts] = useState<LandlordPropertyDraft[]>([]);
  const [rooms, setRooms] = useState(mockLandlordRooms);
  const [propertyImages, setPropertyImages] = useState<Record<string, LandlordImageDraft[]>>(() => mockPropertyImages.reduce<Record<string, LandlordImageDraft[]>>((grouped, image) => {
    const current = grouped[image.propertyId] ?? [];
    grouped[image.propertyId] = [...current, { ...image, isTemporary: false }];
    return grouped;
  }, {}));
  const [roomImages, setRoomImages] = useState<Record<string, LandlordImageDraft[]>>({});
  const [reservations, setReservations] = useState(mockLandlordReservations);
  const propertyImagesRef = useRef(propertyImages);
  const roomImagesRef = useRef(roomImages);

  useEffect(() => { propertyImagesRef.current = propertyImages; }, [propertyImages]);
  useEffect(() => { roomImagesRef.current = roomImages; }, [roomImages]);
  useEffect(() => () => {
    [...Object.values(propertyImagesRef.current).flat(), ...Object.values(roomImagesRef.current).flat()].forEach((image) => {
      if (image.isTemporary && image.src.startsWith("blob:") && typeof URL !== "undefined") URL.revokeObjectURL(image.src);
    });
  }, []);

  const value = useMemo<LandlordPortalContextValue>(() => ({
    landlord,
    managedProperties,
    propertyEdits,
    propertyDrafts,
    rooms,
    propertyImages,
    roomImages,
    reservations,
    respondToReservation: (reservationId, decision, response) => {
      const result = respondToLandlordReservation(reservations, reservationId, decision, response, new Date().toISOString());
      if (result.success) setReservations(result.reservations);
      return { success: result.success, message: result.message };
    },
    updateProfile: (payload) => setLandlord((current) => ({ ...current, ...payload })),
    updateProperty: (propertyId, payload) => setPropertyEdits((current) => ({ ...current, [propertyId]: payload })),
    createPropertyDraft: (payload) => {
      const propertyId = `draft-${Date.now()}`;
      setPropertyDrafts((current) => [...current, { ...payload, propertyId, status: "draft", createdAt: new Date().toISOString() }]);
      return propertyId;
    },
    addRoom: (propertyId, payload) => {
      const roomId = `room-${Date.now()}`;
      setRooms((current) => [...current, { ...payload, id: roomId, propertyId, availableUnits: Math.max(payload.capacity - payload.occupiedUnits, 0), status: payload.occupiedUnits >= payload.capacity ? "full" : "available", updatedAt: new Date().toISOString() }]);
      return roomId;
    },
    updateRoom: (roomId, payload) => setRooms((current) => current.map((room) => room.id === roomId ? { ...room, ...payload, availableUnits: Math.max(payload.capacity - payload.occupiedUnits, 0), status: payload.occupiedUnits >= payload.capacity ? "full" : "available", updatedAt: new Date().toISOString() } : room)),
    archiveRoom: (roomId) => setRooms((current) => current.map((room) => room.id === roomId ? { ...room, status: "unavailable", availableUnits: 0, updatedAt: new Date().toISOString() } : room)),
    addPropertyImages: (propertyId, images) => setPropertyImages((current) => {
      const existing = current[propertyId] ?? [];
      const next = [...existing, ...images].slice(0, 8);
      const primaryId = existing.find((image) => image.isPrimary)?.id ?? next.find((image) => image.isPrimary)?.id ?? next[0]?.id;
      return { ...current, [propertyId]: next.map((image, index) => ({ ...image, sortOrder: index, isPrimary: image.id === primaryId })) };
    }),
    removePropertyImage: (propertyId, imageId) => setPropertyImages((current) => {
      const existing = current[propertyId] ?? [];
      const removed = existing.find((image) => image.id === imageId);
      if (removed?.isTemporary && removed.src.startsWith("blob:") && typeof URL !== "undefined") URL.revokeObjectURL(removed.src);
      const next = existing.filter((image) => image.id !== imageId).map((image, index) => ({ ...image, sortOrder: index }));
      if (next.length > 0 && !next.some((image) => image.isPrimary)) next[0] = { ...next[0], isPrimary: true };
      return { ...current, [propertyId]: next };
    }),
    reorderPropertyImages: (propertyId, imageIds) => setPropertyImages((current) => {
      const existing = current[propertyId] ?? [];
      const byId = new Map(existing.map((image) => [image.id, image]));
      const next = imageIds.map((id) => byId.get(id)).filter((image): image is LandlordImageDraft => Boolean(image));
      existing.forEach((image) => { if (!imageIds.includes(image.id)) next.push(image); });
      return { ...current, [propertyId]: next.map((image, index) => ({ ...image, sortOrder: index })) };
    }),
    setPrimaryPropertyImage: (propertyId, imageId) => setPropertyImages((current) => ({ ...current, [propertyId]: (current[propertyId] ?? []).map((image) => ({ ...image, isPrimary: image.id === imageId })) })),
    addRoomImages: (roomId, images) => setRoomImages((current) => {
      const existing = current[roomId] ?? [];
      const next = [...existing, ...images].slice(0, 8);
      const primaryId = existing.find((image) => image.isPrimary)?.id ?? next.find((image) => image.isPrimary)?.id ?? next[0]?.id;
      return { ...current, [roomId]: next.map((image, index) => ({ ...image, roomId, sortOrder: index, isPrimary: image.id === primaryId })) };
    }),
    removeRoomImage: (roomId, imageId) => setRoomImages((current) => {
      const existing = current[roomId] ?? [];
      const removed = existing.find((image) => image.id === imageId);
      if (removed?.isTemporary && removed.src.startsWith("blob:") && typeof URL !== "undefined") URL.revokeObjectURL(removed.src);
      const next = existing.filter((image) => image.id !== imageId).map((image, index) => ({ ...image, sortOrder: index }));
      if (next.length > 0 && !next.some((image) => image.isPrimary)) next[0] = { ...next[0], isPrimary: true };
      return { ...current, [roomId]: next };
    }),
    reorderRoomImages: (roomId, imageIds) => setRoomImages((current) => {
      const existing = current[roomId] ?? [];
      const byId = new Map(existing.map((image) => [image.id, image]));
      const next = imageIds.map((id) => byId.get(id)).filter((image): image is LandlordImageDraft => Boolean(image));
      existing.forEach((image) => { if (!imageIds.includes(image.id)) next.push(image); });
      return { ...current, [roomId]: next.map((image, index) => ({ ...image, sortOrder: index })) };
    }),
    setPrimaryRoomImage: (roomId, imageId) => setRoomImages((current) => ({ ...current, [roomId]: (current[roomId] ?? []).map((image) => ({ ...image, isPrimary: image.id === imageId })) })),
  }), [landlord, managedProperties, propertyEdits, propertyDrafts, rooms, propertyImages, roomImages, reservations]);

  return <LandlordPortalContext.Provider value={value}>{children}</LandlordPortalContext.Provider>;
}

export function useLandlordPortal() {
  const context = useContext(LandlordPortalContext);
  if (!context) throw new Error("useLandlordPortal must be used inside LandlordPortalProvider");
  return context;
}
