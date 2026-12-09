"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { getRoleDestination } from "../demoAuth";
import { useAuth } from "../AuthProvider";
import type { UserRole } from "../types";

export function RequireRole({ role, children }: { role: UserRole; children: React.ReactNode }) {
  const { user } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }
    if (user.role !== role) router.replace(getRoleDestination(user.role));
  }, [pathname, role, router, user]);

  if (!user || user.role !== role) {
    return <main className="authShell"><section className="authMain"><div className="authContent"><p className="eyebrow">Checking access</p><h1 className="authHeading">Preparing your portal…</h1><p className="authSubtitle">This demo is checking your account permissions.</p></div></section></main>;
  }

  return <>{children}</>;
}
