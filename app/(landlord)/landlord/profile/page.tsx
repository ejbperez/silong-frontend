import type { Metadata } from "next";
import { LandlordProfileContent } from "@/features/landlord/components/LandlordProfileContent";

export const metadata: Metadata = { title: "Landlord profile | Silong", description: "View your Silong landlord profile." };

export default function LandlordProfilePage() {
  return <LandlordProfileContent />;
}
