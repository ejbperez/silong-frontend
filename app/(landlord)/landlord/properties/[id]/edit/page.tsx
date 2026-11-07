import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { properties } from "@/data/properties";
import { LandlordPropertyForm } from "@/features/landlord/components/LandlordPropertyForm";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const property = properties.find((item) => item.id === id);
  return { title: property ? `Edit ${property.name} | Silong` : "Property not found | Silong", description: property ? `Edit the frontend listing for ${property.name}.` : "The landlord property could not be found." };
}

export default async function EditLandlordPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = properties.find((item) => item.id === id);
  if (!property) notFound();
  return <div className="landlordPropertyFormPage"><div className="landlordPageIntro"><p className="sectionKicker">Edit listing</p><h2>Keep {property.name} up to date.</h2><p>These changes are temporary and visible only in this frontend session.</p></div><LandlordPropertyForm propertyId={id} initialValues={{ name: property.name, address: property.address, description: property.description, monthlyFrom: property.monthlyFrom, amenities: property.amenities, houseRules: property.houseRules }} isNew={false} /></div>;
}
