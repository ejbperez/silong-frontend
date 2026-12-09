import type { Metadata } from "next";
import { LandlordSettingsContent } from "@/features/landlord/components/LandlordSettingsContent";

export const metadata: Metadata = { title: "Landlord settings | Silong", description: "Manage your Silong landlord account settings." };

export default function LandlordSettingsPage() {
  return <LandlordSettingsContent />;
}
