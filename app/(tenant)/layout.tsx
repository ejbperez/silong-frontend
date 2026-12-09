import { Suspense } from "react";
import { TenantPortalProvider } from "@/features/tenant/TenantPortalProvider";
import { TenantShell } from "@/features/tenant/components/TenantShell";
import { RequireRole } from "@/features/auth/components/RequireRole";

export default function TenantLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<div className="tenantShell"><main className="tenantContent">Loading tenant portal…</main></div>}><RequireRole role="tenant"><TenantPortalProvider><TenantShell>{children}</TenantShell></TenantPortalProvider></RequireRole></Suspense>;
}
