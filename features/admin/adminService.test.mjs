import test from "node:test";
import assert from "node:assert/strict";
import { getAdminOverview } from "./adminService.ts";

test("builds superadmin overview counts from current records", () => {
  assert.deepEqual(getAdminOverview([
    { role: "landlord", status: "active" },
    { role: "tenant", status: "active" },
    { role: "tenant", status: "suspended" },
  ], [
    { status: "approved" },
    { status: "pending-review" },
    { status: "rejected" },
  ]), {
    totalUsers: 3,
    landlords: 1,
    tenants: 2,
    activeListings: 1,
    pendingListings: 1,
    rejectedListings: 1,
  });
});
