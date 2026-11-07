import type { Metadata } from "next";
import { LandlordPagePlaceholder } from "@/features/landlord/components/LandlordPagePlaceholder";

export const metadata: Metadata = { title: "Landlord dashboard | Silong", description: "Manage your Silong properties and reservation requests." };

export default function LandlordDashboardPage() {
  return <LandlordPagePlaceholder eyebrow="Landlord portal" title="Your properties, all in one place." description="Review your listings, room availability, and reservation activity from a single workspace." actionHref="/landlord/properties" actionLabel="View my properties" />;
}
