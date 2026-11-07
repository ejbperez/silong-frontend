"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, MapPin, PencilSimple, ShieldCheck } from "@phosphor-icons/react";
import { Button } from "@mantine/core";
import { ResilientImage } from "@/components/media/ResilientImage";
import { properties } from "@/data/properties";
import { useLandlordPortal } from "../LandlordPortalProvider";

export function LandlordPropertyDetailsContent({ propertyId }: { propertyId: string }) {
  const { managedProperties, propertyEdits } = useLandlordPortal();
  const managed = managedProperties.find((item) => item.propertyId === propertyId);
  const source = properties.find((item) => item.id === propertyId);
  if (!managed || !source) return <div className="landlordPropertyEmpty"><h2>Property unavailable</h2><p>This property could not be loaded in the frontend demo.</p><Link className="landlordInlineLink" href="/landlord/properties">Back to properties <ArrowRight size={16} /></Link></div>;
  const property = { ...source, ...propertyEdits[propertyId] };
  const statusLabel = managed.status === "pending-review" ? "Pending review" : managed.status === "rejected" ? "Needs changes" : managed.status.charAt(0).toUpperCase() + managed.status.slice(1);
  return <div className="landlordPropertyDetailsPage"><Link className="landlordBackLink" href="/landlord/properties"><ArrowLeft size={17} /> Back to properties</Link><div className="landlordDetailsHeading"><div><p className="sectionKicker">Property overview</p><h2>{property.name}</h2><p><MapPin size={16} /> {property.address}</p></div><span className={`landlordStatus landlordStatus-${managed.status}`}>{statusLabel}</span></div><div className="landlordDetailsGrid"><main className="landlordDetailsMain"><div className="landlordDetailsImage"><ResilientImage src={property.image} alt={`${property.name} accommodation`} fill sizes="(max-width: 800px) 100vw, 700px" unoptimized /></div><section className="landlordDetailsSection"><h3>Description</h3><p>{property.description}</p></section><section className="landlordDetailsSection"><h3>Listing facts</h3><div className="landlordDetailsFacts"><span><b>Starting price</b><strong>₱{property.monthlyFrom.toLocaleString()} / month</strong></span><span><b>Room types</b><strong>{property.rooms.length}</strong></span><span><b>Availability</b><strong>{property.rooms.reduce((total, room) => total + room.availableUnits, 0)} units</strong></span></div></section><section className="landlordDetailsSection"><h3>Amenities</h3><div className="landlordAmenityList">{property.amenities.map((amenity) => <span key={amenity}><Check size={15} /> {amenity}</span>)}</div></section></main><aside className="landlordDetailsAside"><div className="landlordDetailsAsideIcon"><ShieldCheck size={22} weight="duotone" /></div><h3>Keep your listing accurate</h3><p>Accurate pricing, amenities, and house rules help tenants make confident decisions.</p><Button component={Link} href={`/landlord/properties/${propertyId}/edit`} color="silong" leftSection={<PencilSimple size={17} />}>Edit property</Button><Link className="landlordInlineLink" href={`/properties/${property.slug}`}>View public listing <ArrowRight size={16} /></Link></aside></div></div>;
}
