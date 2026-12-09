import type { Metadata } from "next";
import { LandlordReservationDetailsContent } from "@/features/landlord/components/LandlordReservationDetailsContent";

export const metadata: Metadata = { title: "Reservation details | Silong", description: "Review a tenant reservation request on Silong." };

export default async function LandlordReservationDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <LandlordReservationDetailsContent reservationId={id} />;
}
