"use client";

import Link from "next/link";
import { ArrowRight, Buildings, CheckCircle, Clock, PencilSimple } from "@phosphor-icons/react";
import { Button } from "@mantine/core";
import { properties } from "@/data/properties";
import { useLandlordPortal } from "../LandlordPortalProvider";
import { LandlordReservationCard } from "./LandlordReservationCard";
import { LandlordStats } from "./LandlordStats";

export function LandlordDashboardContent() {
  const { landlord, managedProperties, rooms, reservations } = useLandlordPortal();
  const statistics = {
    totalProperties: managedProperties.length,
    approvedProperties: managedProperties.filter((property) => property.status === "approved").length,
    availableRooms: rooms.reduce((total, room) => total + room.availableUnits, 0),
    occupiedRooms: rooms.reduce((total, room) => total + room.occupiedUnits, 0),
    pendingReservations: reservations.filter((reservation) => reservation.status === "pending").length,
  };
  const recentReservations = reservations.slice(0, 3);
  const managedPropertyCards = managedProperties.slice(0, 3).map((managedProperty) => ({
    managedProperty,
    property: properties.find((property) => property.id === managedProperty.propertyId),
  })).filter((item) => item.property);

  return <div className="landlordDashboard"><section className="landlordWelcome"><div><p className="sectionKicker">Good to see you</p><h2>Welcome back, {landlord.firstName}.</h2><p>Keep your listings up to date and respond to tenant requests from one thoughtful workspace.</p></div><Button component={Link} href="/landlord/properties" color="silong" leftSection={<PencilSimple size={18} />}>Manage properties</Button></section><LandlordStats statistics={statistics} /><section className="landlordDashboardSection"><div className="landlordSectionHeading"><div><p className="sectionKicker">Your portfolio</p><h2>Property overview</h2></div><Link className="landlordTextLink" href="/landlord/properties">View all <ArrowRight size={16} /></Link></div>{managedPropertyCards.length ? <div className="landlordPropertyGrid">{managedPropertyCards.map(({ managedProperty, property }) => <article className="landlordPropertyCard" key={managedProperty.propertyId}><div className="landlordPropertyCardHeader"><span className="landlordPropertyIcon"><Buildings size={21} weight="duotone" /></span><span className={`landlordStatus landlordStatus-${managedProperty.status}`}>{managedProperty.status.replace("-", " ")}</span></div><h3>{property!.name}</h3><p>{property!.barangay}, {property!.city}</p><div className="landlordPropertyCardFooter"><span>{property!.rooms.length} room types</span><Link href={`/properties/${property!.slug}`} aria-label={`View ${property!.name} public listing`}>View listing <ArrowRight size={15} /></Link></div></article>)}</div> : <div className="landlordDashboardEmpty"><p>No managed properties yet.</p><Link href="/landlord/properties">Add your first property</Link></div>}</section><section className="landlordDashboardSection"><div className="landlordSectionHeading"><div><p className="sectionKicker">Keep an eye on things</p><h2>Recent requests</h2></div><Link className="landlordTextLink" href="/landlord/reservations">View all <ArrowRight size={16} /></Link></div>{recentReservations.length ? <div className="landlordReservationList">{recentReservations.map((reservation) => <LandlordReservationCard key={reservation.id} reservation={reservation} />)}</div> : <div className="landlordDashboardEmpty"><Clock size={22} /><p>No reservation requests yet.</p></div>}</section><p className="landlordSessionNotice"><CheckCircle size={16} /> This is a frontend-only landlord workspace. Changes and actions are temporary demo behavior until backend integration.</p></div>;
}
