import type { Metadata } from "next";
import { LandlordDashboardContent } from "@/features/landlord/components/LandlordDashboardContent";

export const metadata: Metadata = { title: "Landlord dashboard | Silong", description: "Manage your Silong properties and reservation requests." };

export default function LandlordDashboardPage() {
  return <LandlordDashboardContent />;
}
