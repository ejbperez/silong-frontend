import type { Metadata } from "next";
import { LandlordReservationsContent } from "@/features/landlord/components/LandlordReservationsContent";

export const metadata: Metadata = { title: "Reservations | Silong", description: "Review reservation requests from prospective Silong tenants." };

export default function LandlordReservationsPage() {
  return <LandlordReservationsContent />;
}
