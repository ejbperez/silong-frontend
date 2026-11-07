"use client";

import Link from "next/link";
import { Bell, List, SignOut, UserCircle, X } from "@phosphor-icons/react";
import { Menu } from "@mantine/core";
import { useLandlordPortal } from "../LandlordPortalProvider";

export function LandlordHeader({ title, menuOpen, onMenuToggle }: { title: string; menuOpen: boolean; onMenuToggle: () => void }) {
  const { landlord } = useLandlordPortal();
  const initials = `${landlord.firstName[0]}${landlord.lastName[0]}`;
  return <header className="landlordHeader">
    <div className="landlordHeaderTitle"><button type="button" className="landlordMobileMenu" aria-label={menuOpen ? "Close landlord navigation" : "Open landlord navigation"} aria-expanded={menuOpen} onClick={onMenuToggle}>{menuOpen ? <X size={22} /> : <List size={22} />}</button><div><p className="landlordBreadcrumb">Landlord portal</p><h1>{title}</h1></div></div>
    <div className="landlordHeaderActions"><span className="landlordDemoBadge">Demo mode</span><button type="button" className="landlordIconButton" aria-label="Notifications"><Bell size={21} /></button><Menu shadow="md" width={205} position="bottom-end"><Menu.Target><button type="button" className="landlordProfileButton" aria-label="Open landlord profile menu"><span className="landlordAvatar">{initials}</span><span className="landlordProfileName">{landlord.firstName} {landlord.lastName}</span></button></Menu.Target><Menu.Dropdown><Menu.Label>Frontend-only account</Menu.Label><Menu.Item component={Link} href="/landlord/profile" leftSection={<UserCircle size={17} />}>My profile</Menu.Item><Menu.Item leftSection={<SignOut size={17} />} onClick={() => undefined}>Log out</Menu.Item></Menu.Dropdown></Menu></div>
  </header>;
}
