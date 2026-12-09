import Link from "next/link";
import { ArrowRight, CalendarBlank, MapPin } from "@phosphor-icons/react";
import { properties } from "@/data/properties";
import type { LandlordReservation } from "../types";

export function LandlordReservationCard({ reservation }: { reservation: LandlordReservation }) {
  const property = properties.find((item) => item.id === reservation.propertyId);
  if (!property) return null;
  const room = property.rooms.find((item) => item.id === reservation.roomId);
  return <article className="landlordReservationCard"><div className="landlordReservationBody"><div className="landlordReservationTop"><span className={`landlordStatus landlordStatus-${reservation.status}`}>{reservation.status.replace("-", " ")}</span><span className="landlordReservationReference">{reservation.reference}</span></div><h3>{reservation.tenantName}</h3><p className="landlordReservationProperty"><MapPin size={15} /> {property.name} · {room?.name ?? reservation.roomId}</p><div className="landlordReservationMeta"><span><CalendarBlank size={15} /> Move-in {reservation.moveInDate}</span><strong>₱{reservation.monthlyPrice.toLocaleString()}<small> / month</small></strong></div><Link className="landlordInlineLink" href={`/landlord/reservations/${reservation.id}`}>Review request <ArrowRight size={16} /></Link></div></article>;
}
