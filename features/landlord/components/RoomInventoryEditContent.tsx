"use client";

import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react";
import { RoomInventoryForm } from "./RoomInventoryForm";
import { useLandlordPortal } from "../LandlordPortalProvider";

export function RoomInventoryEditContent({ propertyId, roomId }: { propertyId: string; roomId: string }) {
  const { rooms } = useLandlordPortal();
  const room = rooms.find((item) => item.id === roomId && item.propertyId === propertyId);
  if (!room) return <div className="landlordPropertyEmpty"><h2>Room unavailable</h2><p>This room could not be loaded in the frontend demo.</p><Link className="landlordInlineLink" href={`/landlord/properties/${propertyId}/rooms`}>Back to inventory <ArrowLeft size={16} /></Link></div>;
  return <div className="landlordPropertyFormPage"><div className="landlordPageIntro"><p className="sectionKicker">Room inventory</p><h2>Edit {room.name}.</h2><p>This frontend-only form updates the current demo session.</p></div><RoomInventoryForm propertyId={propertyId} initialRoom={room} /></div>;
}
