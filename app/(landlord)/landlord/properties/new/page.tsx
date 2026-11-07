import type { Metadata } from "next";
import { LandlordPropertyForm } from "@/features/landlord/components/LandlordPropertyForm";

export const metadata: Metadata = { title: "Add property | Silong", description: "Create a property draft for your Silong landlord account." };

export default function NewLandlordPropertyPage() {
  return <div className="landlordPropertyFormPage"><div className="landlordPageIntro"><p className="sectionKicker">Add a listing</p><h2>Create a property draft.</h2><p>Start with the essential details. You can add rooms and images in the next steps.</p></div><LandlordPropertyForm isNew initialValues={{ name: "", address: "", description: "", monthlyFrom: 0, amenities: [], houseRules: [] }} /></div>;
}
