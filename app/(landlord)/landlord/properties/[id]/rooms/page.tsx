import type { Metadata } from "next";
import { RoomInventoryContent } from "@/features/landlord/components/RoomInventoryContent";

export const metadata: Metadata = { title: "Room inventory | Silong", description: "Manage room types and availability for a Silong property." };

export default async function RoomInventoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <RoomInventoryContent propertyId={id} />;
}
