import type { Metadata } from "next";
import { AdminVerificationContent } from "@/features/admin/components/AdminVerificationContent";

export const metadata: Metadata = { title: "Verification | Silong admin", description: "Review landlord listing submissions." };
export default function AdminVerificationPage() { return <AdminVerificationContent />; }
