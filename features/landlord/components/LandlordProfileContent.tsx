"use client";

import Image from "next/image";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Alert, Button, SimpleGrid, Stack, TextInput } from "@mantine/core";
import { Camera, CheckCircle, UserCircle } from "@phosphor-icons/react";
import { useLandlordPortal } from "../LandlordPortalProvider";
import { validateLandlordProfile, type LandlordProfileErrors } from "../validation";
import type { LandlordProfileUpdate } from "../types";

function formatDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-PH", { month: "long", day: "numeric", year: "numeric" });
}

function statusLabel(value: string) {
  return value.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}

export function LandlordProfileContent() {
  const { landlord, updateProfile } = useLandlordPortal();
  const initialValues: LandlordProfileUpdate = { firstName: landlord.firstName, lastName: landlord.lastName, mobileNumber: landlord.mobileNumber, businessName: landlord.businessName, avatarUrl: landlord.avatarUrl };
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<LandlordProfileErrors>({});
  const [feedback, setFeedback] = useState("");

  useEffect(() => () => { if (values.avatarUrl?.startsWith("blob:")) URL.revokeObjectURL(values.avatarUrl); }, [values.avatarUrl]);

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    setValues((current) => ({ ...current, avatarUrl: URL.createObjectURL(file) }));
    setFeedback("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateLandlordProfile(values);
    setErrors(nextErrors);
    setFeedback("");
    if (Object.keys(nextErrors).length) return;
    updateProfile(values);
    setFeedback("Your profile changes are available for this frontend session only.");
  }

  function resetForm() {
    setValues(initialValues);
    setErrors({});
    setFeedback("");
  }

  const initials = `${landlord.firstName[0] ?? ""}${landlord.lastName[0] ?? ""}`;
  return <div className="landlordProfilePage"><div className="landlordPageIntro"><p className="sectionKicker">About your account</p><h2>Landlord profile</h2><p>Keep your contact details and verification information current for tenants.</p></div><div className="landlordSessionNotice">Profile changes are temporary in this frontend demo and are not permanently saved.</div><form className="landlordProfileForm" onSubmit={handleSubmit} noValidate><section className="landlordProfileCard"><div className="landlordProfileCardHeader"><div><h3>Profile information</h3><p>These details help tenants know who manages the property.</p></div><div className="landlordProfileAvatarWrap">{values.avatarUrl ? <Image src={values.avatarUrl} alt="Profile preview" width={78} height={78} unoptimized className="landlordProfileAvatarImage" /> : <span className="landlordProfileAvatarFallback">{initials || <UserCircle size={32} />}</span>}<label className="landlordAvatarUpload" htmlFor="landlord-profile-photo"><Camera size={16} /> Change photo</label><input id="landlord-profile-photo" type="file" accept="image/png,image/jpeg,image/webp" onChange={handleImageChange} /></div></div><Stack gap="md"><SimpleGrid cols={{ base: 1, sm: 2 }}><TextInput label="First name" value={values.firstName} error={errors.firstName} onChange={(event) => setValues({ ...values, firstName: event.currentTarget.value })} required /><TextInput label="Last name" value={values.lastName} error={errors.lastName} onChange={(event) => setValues({ ...values, lastName: event.currentTarget.value })} required /></SimpleGrid><TextInput label="Mobile number" type="tel" value={values.mobileNumber} error={errors.mobileNumber} onChange={(event) => setValues({ ...values, mobileNumber: event.currentTarget.value })} required /><SimpleGrid cols={{ base: 1, sm: 2 }}><TextInput label="Email address" value={landlord.email} readOnly description="Email cannot be changed in the frontend demo." /><TextInput label="Account role" value="Landlord" readOnly /></SimpleGrid><TextInput label="Business name" value={values.businessName ?? ""} onChange={(event) => setValues({ ...values, businessName: event.currentTarget.value })} /><TextInput label="Member since" value={formatDate(landlord.createdAt)} readOnly /></Stack></section><section className="landlordProfileCard landlordVerificationCard"><div><h3>Verification status</h3><p>Your current landlord verification status is shown below. Verification workflow will connect to the backend later.</p></div><span className={`landlordStatus landlordStatus-${landlord.verificationStatus}`}>{statusLabel(landlord.verificationStatus)}</span></section>{feedback && <Alert color="green" icon={<CheckCircle size={18} />} aria-live="polite">{feedback}</Alert>}<div className="landlordProfileActions"><Button type="button" variant="default" onClick={resetForm}>Cancel changes</Button><Button type="submit" color="silong">Save changes</Button></div></form></div>;
}
