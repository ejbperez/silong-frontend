import type { Metadata } from "next";
import { RoomInventoryEditContent } from "@/features/landlord/components/RoomInventoryEditContent";

export const metadata: Metadata = { title: "Edit room type | Silong", description: "Edit a Silong room type." };

export default async function EditRoomPage({ params }: { params: Promise<{ id: string; roomId: string }> }) {
  const { id, roomId } = await params;
  return <RoomInventoryEditContent propertyId={id} roomId={roomId} />;
}
