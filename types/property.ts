export type RoomType = "Private room" | "Shared room" | "Bedspace" | "Studio unit" | "One-bedroom unit";
export type GenderPolicy = "Any gender" | "Female only" | "Male only";
export type BathroomType = "Private bathroom" | "Shared bathroom";
export type UtilityInclusion = "Water included" | "Electricity included" | "Internet included";

export interface Landlord {
  name: string;
  initials: string;
  responseRate: number;
  verified: boolean;
}

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  price: number;
  capacity: number;
  availableUnits: number;
  genderPolicy: GenderPolicy;
  furnished: boolean;
  floorAreaSqm?: number;
  bedCount?: number;
  bathroom?: BathroomType;
  airConditioned?: boolean;
  utilityInclusions?: UtilityInclusion[];
  description: string;
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  city: string;
  barangay: string;
  address: string;
  description: string;
  image: string;
  images: string[];
  monthlyFrom: number;
  featured: boolean;
  recentlyAdded: boolean;
  distanceLabel: string;
  amenities: string[];
  houseRules: string[];
  latitude?: number;
  longitude?: number;
  landlord: Landlord;
  rooms: Room[];
}
