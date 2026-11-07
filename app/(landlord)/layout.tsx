import { Suspense } from "react";
import { LandlordPortalProvider } from "@/features/landlord/LandlordPortalProvider";
import { LandlordShell } from "@/features/landlord/components/LandlordShell";

export default function LandlordLayout({ children }: { children: React.ReactNode }) {
  return <LandlordPortalProvider><Suspense fallback={<div className="landlordShell"><main className="landlordContent">Loading landlord portal…</main></div>}><LandlordShell>{children}</LandlordShell></Suspense></LandlordPortalProvider>;
}
