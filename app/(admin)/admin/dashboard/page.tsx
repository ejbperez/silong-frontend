import type { Metadata } from "next";
import { AdminDashboardContent } from "@/features/admin/components/AdminDashboardContent";

export const metadata: Metadata = { title: "Admin dashboard | Silong", description: "Silong superadmin demo dashboard." };

export default function AdminDashboardPage() {
  return <AdminDashboardContent />;
}
