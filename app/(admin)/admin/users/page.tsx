import type { Metadata } from "next";
import { AdminUsersContent } from "@/features/admin/components/AdminUsersContent";

export const metadata: Metadata = { title: "Users | Silong admin", description: "Review Silong platform users." };
export default function AdminUsersPage() { return <AdminUsersContent />; }
