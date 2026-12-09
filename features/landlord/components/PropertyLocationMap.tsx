"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import type { LocationData } from "./PropertyLocationPicker";

export function PropertyLocationMap({ value, onChange, interactive = true, className = "landlordLocationMap" }: { value: LocationData; onChange?: (location: LocationData) => void; interactive?: boolean; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const initialLocationRef = useRef(value);
  const onChangeRef = useRef(onChange);
  useEffect(() => { onChangeRef.current = onChange; }, [onChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;
    const position: L.LatLngExpression = [initialLocationRef.current.latitude, initialLocationRef.current.longitude];
    const icon = L.divIcon({ className: "silongMapMarker", html: "<span></span>", iconSize: [24, 24], iconAnchor: [12, 24] });
    const map = L.map(container, { scrollWheelZoom: interactive, dragging: interactive }).setView(position, interactive ? 15 : 14);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>' }).addTo(map);
    const marker = L.marker(position, { icon, draggable: interactive }).addTo(map);
    if (interactive && onChangeRef.current) {
      map.on("click", (event) => onChangeRef.current?.({ latitude: event.latlng.lat, longitude: event.latlng.lng }));
      marker.on("dragend", () => { const next = marker.getLatLng(); onChangeRef.current?.({ latitude: next.lat, longitude: next.lng }); });
    }
    mapRef.current = map;
    markerRef.current = marker;
    requestAnimationFrame(() => map.invalidateSize());
    return () => { marker.remove(); map.remove(); markerRef.current = null; mapRef.current = null; };
  }, [interactive]);

  useEffect(() => {
    const marker = markerRef.current;
    const map = mapRef.current;
    if (!marker || !map) return;
    const next: L.LatLngExpression = [value.latitude, value.longitude];
    marker.setLatLng(next);
    map.panTo(next);
  }, [value.latitude, value.longitude]);

  return <div ref={containerRef} className={className} role="application" aria-label="Property location map" />;
}
