"use client";

import Link from "next/link";
import { Buildings, ClipboardText, House, UsersThree, ArrowSquareOut } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";

const links = [{ href: "/admin/dashboard", label: "Dashboard", icon: House }, { href: "/admin/users", label: "Users", icon: UsersThree }, { href: "/admin/listings", label: "Listings", icon: Buildings }, { href: "/admin/verification", label: "Verification", icon: ClipboardText }];

export function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) { const pathname = usePathname(); return <nav className="adminSidebar" aria-label="Superadmin navigation"><div className="adminNavSection"><p className="adminNavLabel">Platform management</p>{links.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className={`adminNavLink ${pathname === href || pathname.startsWith(`${href}/`) ? "adminNavLinkActive" : ""}`} aria-current={pathname === href ? "page" : undefined} onClick={onNavigate}><Icon size={20} weight="duotone" />{label}</Link>)}</div><div className="adminNavBottom"><Link href="/properties" className="adminNavLink" onClick={onNavigate}><ArrowSquareOut size={20} weight="duotone" />View marketplace</Link></div></nav>; }
