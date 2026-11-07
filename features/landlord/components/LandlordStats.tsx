import { Buildings, ClipboardText, Door, UsersThree } from "@phosphor-icons/react";

export function LandlordStats({ statistics }: { statistics: { totalProperties: number; approvedProperties: number; availableRooms: number; occupiedRooms: number; pendingReservations: number } }) {
  const items = [
    { label: "Total properties", value: statistics.totalProperties, detail: `${statistics.approvedProperties} approved`, icon: Buildings, tone: "brown" },
    { label: "Available rooms", value: statistics.availableRooms, detail: "Ready to rent", icon: Door, tone: "sage" },
    { label: "Occupied rooms", value: statistics.occupiedRooms, detail: "Current residents", icon: UsersThree, tone: "terracotta" },
    { label: "Pending requests", value: statistics.pendingReservations, detail: "Needs your review", icon: ClipboardText, tone: "muted" },
  ];
  return <div className="landlordStats" aria-label="Landlord account statistics">{items.map(({ label, value, detail, icon: Icon, tone }) => <article className="landlordStatCard" key={label}><span className={`landlordStatIcon landlordStatIcon-${tone}`}><Icon size={21} weight="duotone" /></span><div><strong>{value}</strong><span>{label}</span><small>{detail}</small></div></article>)}</div>;
}
