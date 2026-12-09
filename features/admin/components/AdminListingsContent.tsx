"use client";

import Link from "next/link";
import { ArrowSquareOut } from "@phosphor-icons/react";
import { Button } from "@mantine/core";
import { useAdminPortal } from "../AdminPortalProvider";

function statusLabel(status: string) { return status.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" "); }
export function AdminListingsContent() { const { listings } = useAdminPortal(); return <div className="adminPage"><div className="adminPageIntro"><p className="sectionKicker">Listing management</p><h2>Review every property.</h2><p>Inspect listing status and open public property pages from the admin workspace.</p></div><section className="adminPanel"><div className="adminListingGrid">{listings.map((listing) => <article className="adminListingCard" key={listing.propertyId}><div className="adminListingCardTop"><span className={`adminStatus adminStatus-${listing.status}`}>{statusLabel(listing.status)}</span><span>{listing.propertyId}</span></div><h3>{listing.name}</h3><p>{listing.address}</p><span className="adminMuted">Landlord: {listing.landlordName}</span><div className="adminCardActions"><Button component={Link} href={`/properties/${listing.propertyId}`} target="_blank" variant="light" color="silong" rightSection={<ArrowSquareOut size={15} />}>Public listing</Button><Button component={Link} href="/admin/verification" variant="subtle" color="silong">Review status</Button></div></article>)}</div></section></div>; }
