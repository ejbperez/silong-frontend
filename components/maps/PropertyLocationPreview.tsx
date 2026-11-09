"use client";

import dynamic from "next/dynamic";
import type { LocationData } from "@/features/landlord/components/PropertyLocationPicker";

const PropertyLocationMap = dynamic(() => import("@/features/landlord/components/PropertyLocationMap").then((module) => module.PropertyLocationMap), { ssr: false, loading: () => <div className="publicLocationMap publicLocationMapLoading">Loading map…</div> });

const defaultLocation: LocationData = { latitude: 14.5176, longitude: 121.0509 };

export function PropertyLocationPreview({ name, latitude, longitude }: { name: string; latitude?: number; longitude?: number }) {
  const location = latitude !== undefined && longitude !== undefined ? { latitude, longitude } : defaultLocation;
  return <div className="publicLocationMapWrap"><PropertyLocationMap value={location} interactive={false} className="publicLocationMap" /><p className="publicLocationPrivacy">Approximate area shown for privacy. Exact location is shared after a reservation request.</p><span className="publicLocationLabel" aria-hidden="true">{name} · approximate area</span></div>;
}
