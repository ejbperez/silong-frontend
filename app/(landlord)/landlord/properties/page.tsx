import type { Metadata } from "next";
import { LandlordPagePlaceholder } from "@/features/landlord/components/LandlordPagePlaceholder";

export const metadata: Metadata = { title: "My properties | Silong", description: "Review and manage your Silong property listings." };

export default function LandlordPropertiesPage() {
  return <LandlordPagePlaceholder eyebrow="Properties" title="Manage your listings." description="Your property list, approval status, and room inventory will appear here." />;
}
