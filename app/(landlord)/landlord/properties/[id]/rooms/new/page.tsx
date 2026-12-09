import type { Metadata } from "next";
import { RoomInventoryForm } from "@/features/landlord/components/RoomInventoryForm";

export const metadata: Metadata = { title: "Add room type | Silong", description: "Add a room type to a Silong property." };

export default async function NewRoomPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <div className="landlordPropertyFormPage"><div className="landlordPageIntro"><p className="sectionKicker">Room inventory</p><h2>Add a room type.</h2><p>This frontend-only form updates the current demo session.</p></div><RoomInventoryForm propertyId={id} /></div>;
}
