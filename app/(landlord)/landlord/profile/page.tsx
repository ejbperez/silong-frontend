import type { Metadata } from "next";
import { LandlordPagePlaceholder } from "@/features/landlord/components/LandlordPagePlaceholder";

export const metadata: Metadata = { title: "Landlord profile | Silong", description: "View your Silong landlord profile." };

export default function LandlordProfilePage() {
  return <LandlordPagePlaceholder eyebrow="Profile" title="Build trust with a complete profile." description="Your contact details and verification information will be managed here." />;
}
