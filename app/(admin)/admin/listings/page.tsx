import type { Metadata } from "next";
import { AdminListingsContent } from "@/features/admin/components/AdminListingsContent";

export const metadata: Metadata = { title: "Listings | Silong admin", description: "Review Silong property listings." };
export default function AdminListingsPage() { return <AdminListingsContent />; }
