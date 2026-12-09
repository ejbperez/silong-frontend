import { Suspense } from "react";
import { LandlordPortalProvider } from "@/features/landlord/LandlordPortalProvider";
import { LandlordShell } from "@/features/landlord/components/LandlordShell";
import { RequireRole } from "@/features/auth/components/RequireRole";

export default function LandlordLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<div className="landlordShell"><main className="landlordContent">Loading landlord portal…</main></div>}><RequireRole role="landlord"><LandlordPortalProvider><LandlordShell>{children}</LandlordShell></LandlordPortalProvider></RequireRole></Suspense>;
}
