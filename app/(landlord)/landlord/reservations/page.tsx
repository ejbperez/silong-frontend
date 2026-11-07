import type { Metadata } from "next";
import { LandlordPagePlaceholder } from "@/features/landlord/components/LandlordPagePlaceholder";

export const metadata: Metadata = { title: "Reservations | Silong", description: "Review reservation requests from prospective Silong tenants." };

export default function LandlordReservationsPage() {
  return <LandlordPagePlaceholder eyebrow="Reservations" title="Stay on top of requests." description="Review tenant reservation requests and respond to them from this workspace." />;
}
