"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Buildings, MagnifyingGlass, Plus, ArrowRight } from "@phosphor-icons/react";
import { Button, Select, TextInput } from "@mantine/core";
import { properties } from "@/data/properties";
import { ResilientImage } from "@/components/media/ResilientImage";
import { useLandlordPortal } from "../LandlordPortalProvider";
import type { LandlordPropertyDraft, LandlordVerificationStatus, ManagedProperty } from "../types";
import type { Property } from "@/types/property";

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "approved", label: "Approved" },
  { value: "pending-review", label: "Pending review" },
  { value: "draft", label: "Draft" },
  { value: "rejected", label: "Needs changes" },
];

const statusLabel = (status: LandlordVerificationStatus) => status === "pending-review" ? "Pending review" : status === "rejected" ? "Needs changes" : status.charAt(0).toUpperCase() + status.slice(1);
type ExistingListing = { managed: ManagedProperty; property: Property; isDraft: false };
type DraftListing = { managed: LandlordPropertyDraft; property: LandlordPropertyDraft; isDraft: true };
type Listing = ExistingListing | DraftListing;

export function LandlordPropertyListContent() {
  const { managedProperties, propertyEdits, propertyDrafts, propertyImages } = useLandlordPortal();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const listings = useMemo<Listing[]>(() => {
    const existingListings: ExistingListing[] = managedProperties.map((managed) => {
      const property = properties.find((item) => item.id === managed.propertyId);
      if (!property) return null;
      const edit = propertyEdits[managed.propertyId];
      return { managed, property: edit ? { ...property, ...edit } : property, isDraft: false };
    }).filter((listing): listing is ExistingListing => Boolean(listing));
    const draftListings: DraftListing[] = propertyDrafts.map((draft) => ({ managed: draft, property: draft, isDraft: true }));
    return [...existingListings, ...draftListings];
  }, [managedProperties, propertyDrafts, propertyEdits]);
  const filteredListings = listings.filter(({ managed, property }) => {
    const matchesStatus = status === "all" || managed.status === status;
    const normalizedQuery = query.trim().toLowerCase();
    return matchesStatus && (!normalizedQuery || property.name.toLowerCase().includes(normalizedQuery) || property.address.toLowerCase().includes(normalizedQuery));
  });

  return <div className="landlordPropertiesPage"><div className="landlordPageIntro landlordPropertiesIntro"><div><p className="sectionKicker">Your portfolio</p><h2>My properties</h2><p>Review listing status and keep your accommodation information ready for tenants.</p></div><Button component={Link} href="/landlord/properties/new" color="silong" leftSection={<Plus size={18} />}>Add property</Button></div><div className="landlordSessionNotice"><Buildings size={16} /> Property changes are temporary in this frontend demo and are not submitted for review yet.</div><div className="landlordPropertyFilters"><TextInput className="landlordPropertySearch" aria-label="Search properties" placeholder="Search by property or address" leftSection={<MagnifyingGlass size={17} />} value={query} onChange={(event) => setQuery(event.currentTarget.value)} /><Select aria-label="Filter properties by status" data={statusOptions} value={status} onChange={(value) => setStatus(value ?? "all")} /></div>{filteredListings.length ? <div className="landlordManagedGrid">{filteredListings.map(({ managed, property, isDraft }) => { const primaryImage = isDraft ? undefined : propertyImages[managed.propertyId]?.find((image) => image.isPrimary)?.src ?? propertyImages[managed.propertyId]?.[0]?.src ?? property.image; return <article className="landlordManagedCard" key={managed.propertyId}><div className="landlordManagedImage">{isDraft ? <div className="landlordDraftImage"><Buildings size={28} /></div> : primaryImage ? <ResilientImage src={primaryImage} alt={`${property.name} accommodation`} fill sizes="(max-width: 700px) 100vw, 33vw" unoptimized /> : <div className="landlordImageFallback" role="img" aria-label="No property image available"><span>No property images</span></div>}</div><div className="landlordManagedBody"><div className="landlordManagedTop"><span className={`landlordStatus landlordStatus-${managed.status}`}>{statusLabel(managed.status)}</span><span>{isDraft ? "No rooms yet" : `${property.rooms.length} room types`}</span></div><h3>{property.name}</h3><p>{property.address}</p><div className="landlordManagedFooter">{isDraft ? <span>Temporary draft</span> : <Link href={`/landlord/properties/${managed.propertyId}`}>Manage listing <ArrowRight size={15} /></Link>}<Link href={isDraft ? "/landlord/properties" : `/properties/${property.slug}`} aria-label={`View ${property.name} listing`}>View listing</Link></div></div></article>; })}</div> : <div className="landlordPropertyEmpty"><Buildings size={28} /><h3>No properties match your search.</h3><p>Try another search or status filter.</p><Button component={Link} href="/landlord/properties/new" variant="light" color="silong">Add a property</Button></div>}</div>;
}
