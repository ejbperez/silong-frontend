"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { LandlordHeader } from "./LandlordHeader";
import { LandlordSidebar } from "./LandlordSidebar";

export function LandlordShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const section = pathname.split("/").filter(Boolean).pop()?.replace(/-/g, " ") ?? "dashboard";
  const title = section.charAt(0).toUpperCase() + section.slice(1);
  return <div className="landlordShell"><aside className="landlordDesktopSidebar"><Logo /><LandlordSidebar /></aside><div className="landlordMain"><LandlordHeader title={title} menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((open) => !open)} /><div className={`landlordMobileSidebar ${menuOpen ? "landlordMobileSidebarOpen" : ""}`}><div className="landlordMobileBrand"><Logo light /></div><LandlordSidebar onNavigate={() => setMenuOpen(false)} /></div><main className="landlordContent">{children}</main></div></div>;
}
