import type {
  LandlordProfileUpdate,
  LandlordPropertyUpdate,
  LandlordRoomUpdate,
} from "./types";

export type LandlordPropertyErrors = Partial<Record<keyof LandlordPropertyUpdate, string>>;
export type LandlordRoomErrors = Partial<Record<keyof LandlordRoomUpdate, string>>;
export type LandlordProfileErrors = Partial<Record<keyof LandlordProfileUpdate, string>>;

const mobilePattern = /^[0-9+()\-\s]{7,20}$/;

export function validateLandlordProperty(values: LandlordPropertyUpdate): LandlordPropertyErrors {
  const errors: LandlordPropertyErrors = {};
  if (!values.name.trim()) errors.name = "Enter a property name.";
  if (!values.address.trim()) errors.address = "Enter the property address.";
  if (!values.description.trim()) errors.description = "Add a short property description.";
  if (!Number.isFinite(values.monthlyFrom) || values.monthlyFrom <= 0) errors.monthlyFrom = "Enter a valid monthly price.";
  if (values.amenities.length === 0) errors.amenities = "Add at least one amenity.";
  if (values.latitude !== undefined && (values.latitude < -90 || values.latitude > 90)) errors.latitude = "Enter a valid latitude.";
  if (values.longitude !== undefined && (values.longitude < -180 || values.longitude > 180)) errors.longitude = "Enter a valid longitude.";
  return errors;
}

export function validateLandlordRoom(values: LandlordRoomUpdate): LandlordRoomErrors {
  const errors: LandlordRoomErrors = {};
  if (!values.name.trim()) errors.name = "Enter a room name.";
  if (!Number.isFinite(values.monthlyPrice) || values.monthlyPrice <= 0) errors.monthlyPrice = "Enter a valid monthly price.";
  if (!Number.isInteger(values.capacity) || values.capacity < 1) errors.capacity = "Capacity must be at least one.";
  if (!Number.isInteger(values.occupiedUnits) || values.occupiedUnits < 0) errors.occupiedUnits = "Enter a valid occupied-unit count.";
  else if (values.occupiedUnits > values.capacity) errors.occupiedUnits = "Occupied units cannot exceed capacity.";
  if (!Number.isFinite(values.floorAreaSqm) || values.floorAreaSqm <= 0) errors.floorAreaSqm = "Enter a valid floor area.";
  if (!Number.isInteger(values.bedCount) || values.bedCount < 1) errors.bedCount = "Bed count must be at least one.";
  return errors;
}

export function validateLandlordProfile(values: LandlordProfileUpdate): LandlordProfileErrors {
  const errors: LandlordProfileErrors = {};
  if (!values.firstName.trim()) errors.firstName = "Enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Enter your last name.";
  if (!values.mobileNumber.trim()) errors.mobileNumber = "Enter your mobile number.";
  else if (!mobilePattern.test(values.mobileNumber.trim())) errors.mobileNumber = "Enter a valid mobile number.";
  return errors;
}

export function validateLandlordPasswordChange(values: { currentPassword: string; newPassword: string; confirmPassword: string }) {
  const errors: Partial<Record<keyof typeof values, string>> = {};
  if (!values.currentPassword) errors.currentPassword = "Enter your current password.";
  if (!values.newPassword) errors.newPassword = "Enter a new password.";
  else if (values.newPassword.length < 8) errors.newPassword = "Use at least 8 characters.";
  if (!values.confirmPassword) errors.confirmPassword = "Confirm your new password.";
  else if (values.newPassword !== values.confirmPassword) errors.confirmPassword = "Passwords do not match.";
  return errors;
}
