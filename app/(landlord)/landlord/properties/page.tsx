import type { Metadata } from "next";
import { LandlordPropertyListContent } from "@/features/landlord/components/LandlordPropertyListContent";

export const metadata: Metadata = { title: "My properties | Silong", description: "Review and manage your Silong property listings." };

export default function LandlordPropertiesPage() {
  return <LandlordPropertyListContent />;
}
