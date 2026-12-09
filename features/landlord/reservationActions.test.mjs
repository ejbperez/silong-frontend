import assert from "node:assert/strict";
import { test } from "node:test";
import { respondToLandlordReservation } from "./reservationActions.ts";

const pendingReservation = {
  id: "reservation-1",
  reference: "SLG-1",
  propertyId: "p-1",
  roomId: "r-1",
  tenantName: "Mika Reyes",
  tenantEmail: "mika@example.com",
  tenantMobileNumber: "+63 917 000 0000",
  moveInDate: "2026-12-01",
  occupants: 1,
  monthlyPrice: 12500,
  message: "I would like to view the room.",
  requestedAt: "2026-11-02",
  status: "pending",
};

test("approves a pending reservation with a normalized response", () => {
  const result = respondToLandlordReservation([pendingReservation], "reservation-1", "approved", "  Please schedule a viewing.  ", "2026-11-24T10:00:00.000Z");

  assert.equal(result.success, true);
  assert.equal(result.reservations[0].status, "approved");
  assert.equal(result.reservations[0].landlordResponse, "Please schedule a viewing.");
  assert.equal(result.reservations[0].respondedAt, "2026-11-24T10:00:00.000Z");
  assert.equal(pendingReservation.status, "pending");
});

test("does not change a finalized reservation", () => {
  const result = respondToLandlordReservation([{ ...pendingReservation, status: "declined" }], "reservation-1", "approved", "New response", "2026-11-24T10:00:00.000Z");

  assert.equal(result.success, false);
  assert.equal(result.reservations[0].status, "declined");
});

test("returns a clear failure for an unknown reservation", () => {
  const result = respondToLandlordReservation([pendingReservation], "missing", "declined", "Not available", "2026-11-24T10:00:00.000Z");

  assert.equal(result.success, false);
  assert.match(result.message, /could not be found/i);
});
