import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { properties } from "@/data/properties";
import { LandlordPropertyDetailsContent } from "@/features/landlord/components/LandlordPropertyDetailsContent";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const property = properties.find((item) => item.id === id);
  return { title: property ? `${property.name} management | Silong` : "Property not found | Silong", description: property ? `Manage ${property.name} on Silong.` : "The landlord property could not be found." };
}

export default async function LandlordPropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!properties.some((property) => property.id === id)) notFound();
  return <LandlordPropertyDetailsContent propertyId={id} />;
}
