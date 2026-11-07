import { properties } from "@/data/properties";
import {
  mockLandlordProfile,
  mockLandlordReservations,
  mockLandlordRooms,
  mockManagedProperties,
  mockPropertyImages,
} from "./data/landlordMockData";
import type {
  LandlordDashboardStatistics,
  LandlordProfile,
  LandlordReservation,
  LandlordRoom,
  ManagedProperty,
  PropertyImage,
} from "./types";

const cloneReservation = (reservation: LandlordReservation): LandlordReservation => ({ ...reservation });

export function getLandlordDashboard(): Promise<LandlordDashboardStatistics> {
  return Promise.resolve({
    totalProperties: mockManagedProperties.length,
    approvedProperties: mockManagedProperties.filter((property) => property.status === "approved").length,
    availableRooms: mockLandlordRooms.reduce((total, room) => total + room.availableUnits, 0),
    occupiedRooms: mockLandlordRooms.reduce((total, room) => total + room.occupiedUnits, 0),
    pendingReservations: mockLandlordReservations.filter((reservation) => reservation.status === "pending").length,
  });
}

export function getLandlordProfile(): Promise<LandlordProfile> {
  return Promise.resolve({ ...mockLandlordProfile });
}

export function getManagedProperties(): Promise<ManagedProperty[]> {
  return Promise.resolve(mockManagedProperties.map((property) => ({ ...property })));
}

export function getManagedProperty(propertyId: string): Promise<ManagedProperty | null> {
  const property = mockManagedProperties.find((item) => item.propertyId === propertyId);
  return Promise.resolve(property ? { ...property } : null);
}

export function getLandlordRooms(propertyId?: string): Promise<LandlordRoom[]> {
  const rooms = propertyId ? mockLandlordRooms.filter((room) => room.propertyId === propertyId) : mockLandlordRooms;
  return Promise.resolve(rooms.map((room) => ({ ...room, amenities: [...room.amenities] })));
}

export function getPropertyImages(propertyId: string): Promise<PropertyImage[]> {
  return Promise.resolve(
    mockPropertyImages
      .filter((image) => image.propertyId === propertyId)
      .map((image) => ({ ...image })),
  );
}

export function getLandlordReservations(): Promise<LandlordReservation[]> {
  return Promise.resolve(mockLandlordReservations.map(cloneReservation));
}

export function getLandlordReservation(reservationId: string): Promise<LandlordReservation | null> {
  const reservation = mockLandlordReservations.find((item) => item.id === reservationId);
  return Promise.resolve(reservation ? cloneReservation(reservation) : null);
}

export function getPropertyForManagement(propertyId: string) {
  return Promise.resolve(properties.find((property) => property.id === propertyId) ?? null);
}
