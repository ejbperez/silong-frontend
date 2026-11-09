"use client";

import { useMemo } from "react";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";
import type { LocationData } from "./PropertyLocationPicker";

function LocationEvents({ onChange }: { onChange?: (location: LocationData) => void }) {
  useMapEvents(onChange ? { click: (event) => onChange({ latitude: event.latlng.lat, longitude: event.latlng.lng }) } : {});
  return null;
}

export function PropertyLocationMap({ value, onChange, interactive = true, className = "landlordLocationMap" }: { value: LocationData; onChange?: (location: LocationData) => void; interactive?: boolean; className?: string }) {
  const markerIcon = useMemo(() => L.divIcon({ className: "silongMapMarker", html: "<span></span>", iconSize: [24, 24], iconAnchor: [12, 24] }), []);
  const position: [number, number] = [value.latitude, value.longitude];
  return <MapContainer center={position} zoom={interactive ? 15 : 14} scrollWheelZoom={interactive} dragging={interactive} className={className}><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" /><LocationEvents onChange={onChange} /><Marker position={position} icon={markerIcon} draggable={interactive} eventHandlers={interactive && onChange ? { dragend: (event) => { const marker = event.target as L.Marker; const next = marker.getLatLng(); onChange({ latitude: next.lat, longitude: next.lng }); } } : undefined} /></MapContainer>;
}
