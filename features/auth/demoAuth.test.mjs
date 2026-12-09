import assert from "node:assert/strict";
import { test } from "node:test";
import { authenticateDemoUser, getRoleDestination } from "./demoAuth.ts";

test("authenticates the seeded landlord demo account", () => {
  const result = authenticateDemoUser("landlord@silong.test", "password123");

  assert.equal(result.success, true);
  assert.equal(result.user?.role, "landlord");
});

test("rejects invalid demo credentials", () => {
  const result = authenticateDemoUser("landlord@silong.test", "wrong-password");

  assert.equal(result.success, false);
  assert.equal(result.user, undefined);
});

test("maps each role to its protected portal", () => {
  assert.equal(getRoleDestination("tenant"), "/tenant/dashboard");
  assert.equal(getRoleDestination("landlord"), "/landlord/dashboard");
  assert.equal(getRoleDestination("superadmin"), "/admin/dashboard");
});
