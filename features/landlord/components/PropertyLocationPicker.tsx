"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { Button } from "@mantine/core";
import { Crosshair, MapPin } from "@phosphor-icons/react";
import { reverseGeocode } from "../locationService";

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy?: number;
  address?: string;
}

const defaultLocation: LocationData = { latitude: 14.5176, longitude: 121.0509 };
const PropertyLocationMap = dynamic(() => import("./PropertyLocationMap").then((module) => module.PropertyLocationMap), { ssr: false, loading: () => <div className="landlordLocationMap landlordLocationMapLoading">Loading map…</div> });

export function PropertyLocationPicker({ value, onChange }: { value?: LocationData; onChange: (location: LocationData) => void }) {
  const [location, setLocation] = useState<LocationData>(value ?? defaultLocation);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState("");
  const [addressLoading, setAddressLoading] = useState(false);
  const [addressMessage, setAddressMessage] = useState("");
  const requestController = useRef<AbortController | null>(null);

  function updateLocation(next: LocationData) {
    setLocation(next);
    setError("");
    setAddressMessage("");
    onChange(next);
    requestController.current?.abort();
    const controller = new AbortController();
    requestController.current = controller;
    setAddressLoading(true);
    void reverseGeocode(next.latitude, next.longitude, controller.signal).then((result) => {
      if (!result || controller.signal.aborted) return;
      const geocodedLocation = { ...next, address: result.displayName };
      setLocation(geocodedLocation);
      onChange(geocodedLocation);
      setAddressMessage("Address updated from the pinned location. You can still edit it manually.");
    }).catch((reason: unknown) => {
      if (controller.signal.aborted) return;
      setAddressMessage("We could not find an address for this pin. You can enter the address manually.");
      void reason;
    }).finally(() => {
      if (!controller.signal.aborted) setAddressLoading(false);
    });
  }

  function useCurrentLocation() {
    if (!navigator.geolocation) { setError("Location services are not available in this browser. You can place the pin manually."); return; }
    setLocating(true);
    setError("");
    navigator.geolocation.getCurrentPosition((position) => { updateLocation({ latitude: position.coords.latitude, longitude: position.coords.longitude, accuracy: position.coords.accuracy }); setLocating(false); }, () => { setError("We could not access your current location. Please allow permission or place the pin manually."); setLocating(false); }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
  }

  return <div className="landlordLocationPicker"><div className="landlordLocationToolbar"><div><h3>Property location</h3><p>Use your location, click the map, or drag the pin to the exact property position.</p></div><Button type="button" variant="light" color="silong" leftSection={<Crosshair size={17} />} loading={locating} onClick={useCurrentLocation}>Use my location</Button></div><PropertyLocationMap value={location} onChange={updateLocation} /><div className="landlordLocationCoordinates"><MapPin size={17} /><span>Latitude <strong>{location.latitude.toFixed(6)}</strong></span><span>Longitude <strong>{location.longitude.toFixed(6)}</strong></span>{location.accuracy ? <small>GPS accuracy ±{Math.round(location.accuracy)} m</small> : null}</div>{addressLoading && <p className="landlordLocationStatus" aria-live="polite">Finding the address for this pin…</p>}{addressMessage && <p className="landlordLocationStatus" aria-live="polite">{addressMessage}</p>}{error && <p className="landlordLocationError" role="alert">{error}</p>}<p className="landlordLocationNote">The exact location is for your listing management. Silong can show an approximate public location to tenants.</p></div>;
}
