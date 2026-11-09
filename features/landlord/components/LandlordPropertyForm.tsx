"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Alert, Button, MultiSelect, NumberInput, SimpleGrid, Stack, TextInput, Textarea } from "@mantine/core";
import { CheckCircle } from "@phosphor-icons/react";
import { useLandlordPortal } from "../LandlordPortalProvider";
import { validateLandlordProperty, type LandlordPropertyErrors } from "../validation";
import type { LandlordPropertyUpdate } from "../types";
import { PropertyLocationPicker } from "./PropertyLocationPicker";

const amenities = ["Wi-Fi", "Air conditioning", "Shared kitchen", "Laundry area", "CCTV", "Study area", "Water included", "Gate security"];

export function LandlordPropertyForm({ propertyId, initialValues, isNew }: { propertyId?: string; initialValues: LandlordPropertyUpdate; isNew: boolean }) {
  const router = useRouter();
  const { updateProperty, createPropertyDraft } = useLandlordPortal();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<LandlordPropertyErrors>({});
  const [feedback, setFeedback] = useState("");
  const update = <K extends keyof LandlordPropertyUpdate>(field: K, value: LandlordPropertyUpdate[K]) => setValues((current) => ({ ...current, [field]: value }));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateLandlordProperty(values);
    setErrors(nextErrors);
    setFeedback("");
    if (Object.keys(nextErrors).length) return;
    if (isNew) { createPropertyDraft(values); router.push("/landlord/properties"); return; }
    if (propertyId) updateProperty(propertyId, values);
    setFeedback("Your property changes are available for this frontend session only.");
  }

  return <form className="landlordPropertyForm" onSubmit={handleSubmit} noValidate><section className="landlordFormCard"><div className="landlordFormCardHeader"><div><h3>{isNew ? "Property information" : "Listing information"}</h3><p>Keep the basics clear and helpful for people looking for a place to stay.</p></div></div><Stack gap="md"><TextInput label="Property name" placeholder="e.g. Sampaguita Residence" value={values.name} error={errors.name} onChange={(event) => update("name", event.currentTarget.value)} required /><TextInput label="Address" placeholder="Street, barangay, city" value={values.address} error={errors.address} onChange={(event) => update("address", event.currentTarget.value)} required /><PropertyLocationPicker value={values.latitude !== undefined && values.longitude !== undefined ? { latitude: values.latitude, longitude: values.longitude, accuracy: values.locationAccuracy, address: values.address } : undefined} onChange={(location) => setValues((current) => ({ ...current, address: location.address ?? current.address, latitude: location.latitude, longitude: location.longitude, locationAccuracy: location.accuracy }))} /><Textarea label="Description" placeholder="Describe the atmosphere and location." minRows={4} value={values.description} error={errors.description} onChange={(event) => update("description", event.currentTarget.value)} required /><SimpleGrid cols={{ base: 1, sm: 2 }}><NumberInput label="Monthly price from" prefix="₱" min={1} value={values.monthlyFrom} error={errors.monthlyFrom} onChange={(value) => update("monthlyFrom", typeof value === "number" ? value : Number(value) || 0)} required /><MultiSelect label="Amenities" placeholder="Choose amenities" data={amenities} value={values.amenities} error={errors.amenities} onChange={(value) => update("amenities", value)} searchable /></SimpleGrid><Textarea label="House rules" description="Add one rule per line." minRows={3} value={values.houseRules.join("\n")} onChange={(event) => update("houseRules", event.currentTarget.value.split("\n").map((rule) => rule.trim()).filter(Boolean))} /></Stack></section>{feedback && <Alert color="green" icon={<CheckCircle size={18} />} aria-live="polite">{feedback}</Alert>}<div className="landlordFormActions"><Button type="button" variant="default" onClick={() => router.back()}>Cancel</Button><Button type="submit" color="silong">{isNew ? "Save as draft" : "Save changes"}</Button></div></form>;
}
