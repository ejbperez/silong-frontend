"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ClipboardText, FunnelSimple, Plus } from "@phosphor-icons/react";
import { Button } from "@mantine/core";
import { useLandlordPortal } from "../LandlordPortalProvider";
import type { LandlordReservationStatus } from "../types";
import { LandlordReservationCard } from "./LandlordReservationCard";

type ReservationFilter = "all" | LandlordReservationStatus;

const filters: { value: ReservationFilter; label: string }[] = [
  { value: "all", label: "All requests" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "declined", label: "Declined" },
  { value: "cancelled", label: "Cancelled" },
];

export function LandlordReservationsContent() {
  const { reservations } = useLandlordPortal();
  const [filter, setFilter] = useState<ReservationFilter>("all");
  const counts = useMemo(() => ({
    all: reservations.length,
    pending: reservations.filter((item) => item.status === "pending").length,
    approved: reservations.filter((item) => item.status === "approved").length,
    declined: reservations.filter((item) => item.status === "declined").length,
    cancelled: reservations.filter((item) => item.status === "cancelled").length,
  }), [reservations]);
  const filteredReservations = filter === "all" ? reservations : reservations.filter((item) => item.status === filter);

  return <div className="landlordReservationsPage">
    <div className="landlordPageIntro landlordPropertiesIntro">
      <div><p className="sectionKicker">Tenant requests</p><h2>Review reservation requests.</h2><p>Respond thoughtfully to people interested in your rooms and keep every decision easy to follow.</p></div>
      <Button component={Link} href="/landlord/properties" variant="light" color="silong" leftSection={<Plus size={17} />}>Manage properties</Button>
    </div>
    <p className="landlordSessionNotice"><ClipboardText size={16} /> Approvals and declines are temporary changes for this frontend demo session.</p>
    <div className="landlordReservationSummary" aria-label="Reservation request summary">{filters.map(({ value, label }) => <div key={value}><span>{label}</span><strong>{counts[value]}</strong></div>)}</div>
    <div className="landlordReservationFilters" aria-label="Filter reservation requests">{filters.map(({ value, label }) => <button type="button" key={value} className={`landlordReservationFilter ${filter === value ? "landlordReservationFilterActive" : ""}`} aria-pressed={filter === value} onClick={() => setFilter(value)}><FunnelSimple size={15} />{label}<span>{counts[value]}</span></button>)}</div>
    {filteredReservations.length > 0 ? <div className="landlordReservationList">{filteredReservations.map((reservation) => <LandlordReservationCard key={reservation.id} reservation={reservation} />)}</div> : <div className="landlordPropertyEmpty"><ClipboardText size={32} weight="duotone" /><h3>No {filter === "all" ? "reservation" : filter} requests</h3><p>There are no requests matching this filter in the current demo session.</p><Button component={Link} href="/landlord/properties" variant="light" color="silong">View properties</Button></div>}
  </div>;
}
