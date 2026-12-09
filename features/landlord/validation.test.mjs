import test from "node:test";
import assert from "node:assert/strict";
import { validateLandlordPasswordChange } from "./validation.ts";

test("rejects incomplete landlord password changes", () => {
  assert.deepEqual(validateLandlordPasswordChange({ currentPassword: "", newPassword: "short", confirmPassword: "different" }), {
    currentPassword: "Enter your current password.",
    newPassword: "Use at least 8 characters.",
    confirmPassword: "Passwords do not match.",
  });
});

test("accepts a matching landlord password change", () => {
  assert.deepEqual(validateLandlordPasswordChange({ currentPassword: "current", newPassword: "newpassword", confirmPassword: "newpassword" }), {});
});
