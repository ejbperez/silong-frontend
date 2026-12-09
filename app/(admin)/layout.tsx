import { Suspense } from "react";
import { RequireRole } from "@/features/auth/components/RequireRole";
import { AdminPortalProvider } from "@/features/admin/AdminPortalProvider";
import { AdminShell } from "@/features/admin/components/AdminShell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<main className="authShell"><section className="authMain"><div className="authContent">Checking admin access…</div></section></main>}><RequireRole role="superadmin"><AdminPortalProvider><AdminShell>{children}</AdminShell></AdminPortalProvider></RequireRole></Suspense>;
}
