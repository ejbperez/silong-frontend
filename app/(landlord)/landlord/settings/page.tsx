import type { Metadata } from "next";
import { LandlordPagePlaceholder } from "@/features/landlord/components/LandlordPagePlaceholder";

export const metadata: Metadata = { title: "Landlord settings | Silong", description: "Manage your Silong landlord account settings." };

export default function LandlordSettingsPage() {
  return <LandlordPagePlaceholder eyebrow="Settings" title="Keep your account preferences simple." description="Notification and account preferences will be added here in a later milestone." />;
}
