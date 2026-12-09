# Phase 5 Milestone 5 Room Inventory Completion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task with review checkpoints.

**Goal:** Complete the frontend-only room and bedspace inventory workflow so landlords can create a property draft, add multiple room types, maintain occupancy, and expose only accurate room-derived information to the marketplace.

**Architecture:** Keep property-level information and room-level inventory separate. Property drafts and room records remain in `LandlordPortalProvider` as temporary session state; no API, database, authentication, or localStorage is introduced. Marketplace cards and filters consume the shared `Property`/`Room` contracts and derive price and availability from room records.

**Tech Stack:** Next.js 16.4.5 App Router, React 19, TypeScript, Mantine, Phosphor Icons, Leaflet, CSS Modules/global Silong styles, ESLint.

**Spec:** `PHASE-5-LANDLORD-PORTAL-MILESTONES.md`, Milestone 5: Room and Bedspace Inventory.

## Global Constraints

- Do not implement Laravel API integration, authentication, authorization, tokens, or database persistence.
- Do not use localStorage as a replacement for backend persistence.
- Preserve the existing public marketplace, authentication UI, and tenant portal routes.
- Reuse existing property interfaces and avoid duplicating the marketplace property dataset.
- Clearly label temporary behavior as frontend-only or demo behavior.
- Keep the map interaction frontend-only and retain OpenStreetMap attribution.
- Keep room mutations scoped to the current React provider session.
- Do not use browser `alert()` or `confirm()` dialogs; use accessible in-app confirmation UI and toast notifications.

---

### Task 1: Establish a draft-safe property and room state contract

**Files:**
- Modify: `features/landlord/types.ts`
- Modify: `features/landlord/LandlordPortalProvider.tsx`
- Modify: `features/landlord/data/landlordMockData.ts`
- Modify: `data/properties.ts`

**Interfaces:**
- `createPropertyDraft(payload: LandlordPropertyUpdate): string` returns the new draft property ID.
- `addRoom(propertyId: string, payload: LandlordRoomUpdate): void` creates a room linked to an existing or draft property.
- `updateRoom(roomId: string, payload: LandlordRoomUpdate): void` recalculates `availableUnits` and `status`.
- `archiveRoom(roomId: string): void` sets `status` to `unavailable` and `availableUnits` to `0`.

- [ ] **Step 1: Inspect the current provider state and confirm that drafts and rooms use the same property ID format.**

- [ ] **Step 2: Change `createPropertyDraft` to return the generated draft ID while preserving its existing temporary-session behavior.**

```ts
const propertyId = `draft-${Date.now()}`;
setPropertyDrafts((current) => [
  ...current,
  { ...payload, propertyId, status: "draft", createdAt: new Date().toISOString() },
]);
return propertyId;
```

- [ ] **Step 3: Add draft-safe room lookup helpers to the provider or a colocated landlord service without importing Laravel-specific types.**

- [ ] **Step 4: Run `npm.cmd run lint` and confirm the changed provider contract has no TypeScript or hook errors.**

- [ ] **Step 5: Commit the state-contract change.**

```powershell
git add features/landlord/types.ts features/landlord/LandlordPortalProvider.tsx features/landlord/data/landlordMockData.ts data/properties.ts
git commit -m "feat: stabilize landlord room inventory state"
```

### Task 2: Complete the add-property-to-room-inventory flow

**Files:**
- Modify: `features/landlord/components/LandlordPropertyForm.tsx`
- Modify: `app/(landlord)/landlord/properties/new/page.tsx`
- Modify: `features/landlord/components/RoomInventoryContent.tsx`
- Modify: `app/(landlord)/landlord/properties/[id]/rooms/page.tsx`
- Create: `app/(landlord)/landlord/properties/[id]/rooms/new/page.tsx` if the route is not already present

**Interfaces:**
- A successful new-property submit navigates to `/landlord/properties/{draftId}/rooms`.
- The room inventory page renders both seeded property IDs and `draft-*` property IDs.

- [ ] **Step 1: Add a failing manual route check: submit the new-property form and record that the current implementation does not yet navigate to a draft-specific room page.**

Expected current behavior: the form saves a draft and returns to `/landlord/properties`; the target behavior is a draft-specific room-inventory route.

- [ ] **Step 2: Update the form to use the returned draft ID and navigate to the room inventory route after validation succeeds.**

```ts
if (isNew) {
  const draftId = createPropertyDraft(values);
  router.push(`/landlord/properties/${draftId}/rooms`);
  return;
}
```

- [ ] **Step 3: Render draft property metadata from `propertyDrafts` when the requested ID starts with `draft-`; keep seeded properties sourced from `data/properties.ts`.**

- [ ] **Step 4: Add a clear empty state for a new draft with a primary “Add room type” action and copy stating that the listing is still frontend-only.**

- [ ] **Step 5: Run route smoke checks for `/landlord/properties/new` and `/landlord/properties/draft-test/rooms`; confirm the invalid draft ID renders a proper unavailable state rather than throwing.**

- [ ] **Step 6: Commit the guided draft flow.**

```powershell
git add "app/(landlord)/landlord/properties" features/landlord/components/LandlordPropertyForm.tsx features/landlord/components/RoomInventoryContent.tsx
git commit -m "feat: connect property drafts to room inventory"
```

### Task 3: Make room inventory actions complete and accessible

**Files:**
- Modify: `features/landlord/components/RoomInventoryContent.tsx`
- Modify: `features/landlord/components/RoomInventoryForm.tsx`
- Modify: `features/landlord/validation.ts`
- Modify: `features/landlord/components/LandlordPropertyDetailsContent.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- `validateLandlordRoom` rejects non-positive price, capacity below one, occupied units above capacity, floor area below one, and bed count below one.
- Inventory summary displays room types, available spaces, occupied spaces, and unavailable rooms.

- [ ] **Step 1: Add validation cases for floor area, bed count, and the existing occupancy relationship.**

```ts
if (!Number.isFinite(values.floorAreaSqm) || values.floorAreaSqm <= 0) {
  errors.floorAreaSqm = "Enter a valid floor area.";
}
if (!Number.isInteger(values.bedCount) || values.bedCount < 1) {
  errors.bedCount = "Bed count must be at least one.";
}
```

- [ ] **Step 2: Display validation messages beside every numeric field and ensure labels are associated with their controls through Mantine’s label behavior.**

- [ ] **Step 3: Replace any browser `alert()` or `confirm()` usage with an accessible in-app confirmation flow, using explicit copy that archiving is temporary and changes only the current demo session.**

- [ ] **Step 4: Add in-app toast notifications for successful room creation, updates, archive actions, and recoverable failures; keep field-level validation inline beside the relevant controls.**

Use a shared notification surface mounted once at the application shell. Notifications must include a short title and actionable message, close automatically for success, remain visible long enough to be read, and never be the only place where a validation error is communicated.

- [ ] **Step 5: Add a “Manage room inventory” link to the landlord property details aside and a room count/availability summary.**

- [ ] **Step 6: Verify keyboard access, 44px minimum interactive targets, focus outlines, mobile stacking, and no-available-room states.**

- [ ] **Step 7: Run `npm.cmd run lint` and manually exercise add, edit, invalid input, full occupancy, archive confirmation, success toast, and failure feedback flows.**

- [ ] **Step 8: Search the landlord room workflow for browser dialog calls and confirm no `alert(` or `confirm(` usage remains.**

- [ ] **Step 9: Commit the inventory interaction improvements.**

```powershell
git add features/landlord/components features/landlord/validation.ts app/globals.css
git commit -m "feat: complete landlord room inventory interactions"
```

### Task 4: Align marketplace logic with room inventory

**Files:**
- Modify: `features/properties/PropertySearch.tsx`
- Modify: `components/properties/PropertyCard.tsx`
- Modify: `app/properties/[slug]/page.tsx`
- Modify: `data/properties.ts`

**Interfaces:**
- `getPropertyMonthlyFrom(property)` returns the lowest price among available rooms, falling back to all rooms when none are available.
- `getPropertyAvailableUnits(property)` returns the sum of room `availableUnits`.

- [ ] **Step 1: Confirm the available-room predicate is shared by search filtering, card availability, and property details.**

```ts
const availableRooms = property.rooms.filter((room) => room.availableUnits > 0);
```

- [ ] **Step 2: Add all supported room types to the marketplace filter options, including studio and one-bedroom units.**

- [ ] **Step 3: Make card price, availability text, and sorting use the shared helpers instead of the manually maintained `monthlyFrom` field.**

- [ ] **Step 4: Add room detail badges for bathroom, floor area, furnishing, air-conditioning, and utility inclusions without exposing landlord-only exact coordinates.**

- [ ] **Step 5: Verify that full rooms do not satisfy availability filters and that a property with no available rooms shows the correct empty state.**

- [ ] **Step 6: Run `npm.cmd run lint` and `npm.cmd run build`.**

- [ ] **Step 7: Commit marketplace alignment.**

```powershell
git add features/properties/PropertySearch.tsx components/properties/PropertyCard.tsx "app/properties/[slug]/page.tsx" data/properties.ts
git commit -m "feat: align marketplace with room availability"
```

### Task 5: Verify Milestone 5 and prepare Milestone 6

**Files:**
- Review: `PHASE-5-LANDLORD-PORTAL-MILESTONES.md`
- Review: all files changed in Tasks 1–4

- [ ] **Step 1: Run `npm.cmd run lint`.**

- [ ] **Step 2: Run `npm.cmd run build`.**

- [ ] **Step 3: Start the dev server and verify HTTP 200 responses for:**

```text
/
/properties
/properties/the-olive-house-bgc
/landlord/properties
/landlord/properties/new
/landlord/properties/p-1
/landlord/properties/p-1/rooms
/landlord/properties/p-1/rooms/new
/tenant/dashboard
```

- [ ] **Step 4: Verify invalid property, draft, and room IDs render controlled not-found or unavailable states.**

- [ ] **Step 5: Manually test desktop, tablet, and mobile layouts; keyboard navigation; room add/edit/archive; and the property-to-room flow.**

- [ ] **Step 6: Run `git diff --check` and confirm planning documents remain untracked or ignored according to the project’s existing policy.**

- [ ] **Step 7: Commit the verification result.**

```powershell
git add docs/superpowers/plans/2026-11-14-phase-5-milestone-5-room-inventory.md
git commit -m "chore: verify landlord room inventory milestone"
```

## Self-Review

- Milestone 5 requirements are covered by Tasks 1–4: room inventory view, add/edit forms, room types, price, capacity, occupants, amenities, gender policy, availability status, occupancy indicators, and archive behavior.
- No backend, authentication, database, payment, or Laravel work is included.
- The plan preserves the existing map privacy behavior and public marketplace contracts.
- After Task 5 passes, Milestone 6 is Image Management UI.
