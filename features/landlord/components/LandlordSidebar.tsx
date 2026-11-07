"use client";

import Link from "next/link";
import { ArrowSquareOut, Buildings, ClipboardText, Gear, House, User } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/landlord/dashboard", label: "Dashboard", icon: House },
  { href: "/landlord/properties", label: "My properties", icon: Buildings },
  { href: "/landlord/reservations", label: "Reservations", icon: ClipboardText },
  { href: "/landlord/profile", label: "My profile", icon: User },
  { href: "/landlord/settings", label: "Settings", icon: Gear },
];

export function LandlordSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return <nav className="landlordSidebar" aria-label="Landlord portal navigation">
    <div className="landlordNavSection">
      <p className="landlordNavLabel">Manage your space</p>
      {links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className={`landlordNavLink ${pathname === href || pathname.startsWith(`${href}/`) ? "landlordNavLinkActive" : ""}`} aria-current={pathname === href ? "page" : undefined} onClick={onNavigate}><Icon size={20} weight="duotone" />{label}</Link>)}
    </div>
    <div className="landlordNavBottom"><Link href="/properties" className="landlordNavLink" onClick={onNavigate}><ArrowSquareOut size={20} weight="duotone" />View marketplace</Link></div>
  </nav>;
}
