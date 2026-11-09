export interface ReverseGeocodeResult {
  displayName: string;
  latitude: number;
  longitude: number;
}

interface NominatimResponse {
  display_name?: string;
  lat?: string;
  lon?: string;
  address?: {
    road?: string;
    house_number?: string;
    neighbourhood?: string;
    suburb?: string;
    village?: string;
    quarter?: string;
    city_district?: string;
    city?: string;
    town?: string;
    municipality?: string;
    state?: string;
  };
}

export async function reverseGeocode(latitude: number, longitude: number, signal?: AbortSignal): Promise<ReverseGeocodeResult | null> {
  const params = new URLSearchParams({ format: "jsonv2", lat: latitude.toString(), lon: longitude.toString(), zoom: "18", addressdetails: "1" });
  const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params}`, { headers: { Accept: "application/json" }, signal });
  if (!response.ok) throw new Error(`Reverse geocoding failed with status ${response.status}.`);
  const result = await response.json() as NominatimResponse;
  if (!result.display_name || !result.lat || !result.lon) return null;
  const address = result.address ?? {};
  const street = [address.house_number, address.road].filter(Boolean).join(" ");
  const locality = [address.neighbourhood ?? address.suburb ?? address.village ?? address.quarter ?? address.city_district, address.city ?? address.town ?? address.municipality, address.state].filter(Boolean);
  const displayName = [street, ...locality].filter(Boolean).join(", ") || result.display_name;
  return { displayName, latitude: Number(result.lat), longitude: Number(result.lon) };
}
