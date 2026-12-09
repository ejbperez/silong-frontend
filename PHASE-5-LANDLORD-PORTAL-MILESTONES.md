# Silong Phase 5 Landlord Portal Milestones

> **Implementation note:** Complete one milestone at a time. Run the listed verification checks and review the result before starting the next milestone.

**Goal:** Build a polished, frontend-only landlord portal for managing Silong properties, rooms, images, and reservation requests.

**Architecture:** Keep landlord types, mock records, validation, and temporary session behavior inside `features/landlord`. Reuse the existing property interfaces and marketplace data where appropriate. Expose behavior through frontend-only services and a React provider so the UI can later switch to Laravel API calls without being rebuilt.

**Tech Stack:** Next.js App Router, TypeScript, Mantine UI, Phosphor Icons, existing Silong theme, existing global styles, and current mock property data.

## Global Constraints

- Do not implement Laravel API integration, authentication, authorization, tokens, or database persistence.
- Do not use localStorage as a replacement for backend persistence.
- Preserve the existing public marketplace, authentication UI, and tenant portal routes.
- Reuse existing property interfaces and avoid duplicating the marketplace property dataset.
- Clearly label temporary behavior as frontend-only or demo behavior.
- Use semantic landmarks, keyboard-visible focus states, accessible form labels, and minimum 44px touch targets.
- Preserve the Silong palette, Manrope headings, Inter interface text, responsive layouts, and existing sticky tenant portal behavior.
- Keep image upload interactions frontend-only; do not upload files to a server.

## Target Route Structure

```text
app/
  (landlord)/
    landlord/
      layout.tsx
      dashboard/page.tsx
      properties/page.tsx
      properties/new/page.tsx
      properties/[id]/page.tsx
      properties/[id]/edit/page.tsx
      properties/[id]/rooms/page.tsx
      reservations/page.tsx
      reservations/[id]/page.tsx
      profile/page.tsx
      settings/page.tsx
```

## Target Feature Structure

```text
features/landlord/
  components/
    LandlordShell.tsx
    LandlordSidebar.tsx
    LandlordHeader.tsx
    LandlordStats.tsx
    LandlordPropertyCard.tsx
    RoomInventoryTable.tsx
    ImageUploadPanel.tsx
    LandlordReservationCard.tsx
    LandlordEmptyState.tsx
  data/
    landlordMockData.ts
  service.ts
  types.ts
  validation.ts
  LandlordPortalProvider.tsx
```

## Milestone 1: Landlord Domain Types and Mock Services

**Purpose:** Establish stable contracts before building screens.

**Implement:**

- Define landlord, managed property, room inventory, image, reservation action, and verification-status interfaces.
- Add mock landlord data linked to existing property records where possible.
- Include properties with draft, pending-review, approved, and rejected states.
- Include private-room, shared-room, and bedspace inventory examples.
- Add frontend-only service functions for dashboard summaries, properties, rooms, and reservations.
- Add validation helpers for property, room, and profile forms.

**Verification:** Run lint and build. Confirm no Laravel-specific types, API calls, or duplicated property datasets are introduced.

**Commit boundary:** `feat: add landlord portal domain models`

## Milestone 2: Landlord Portal Shell and Responsive Navigation

**Purpose:** Provide a consistent layout for every landlord route.

**Implement:**

- Desktop sidebar for dashboard, properties, reservations, profile, settings, and marketplace.
- Mobile drawer with keyboard support and minimum 44px touch targets.
- Active route indication using `usePathname`.
- Sticky sidebar and header behavior consistent with the tenant portal.
- Demo-mode and frontend-only labels.
- Provider-based temporary landlord state.

**Verification:** Render every target route, test desktop/mobile navigation, and confirm existing public and tenant layouts are unchanged.

**Commit boundary:** `feat: add landlord portal shell`

## Milestone 3: Landlord Dashboard

**Purpose:** Give landlords a useful overview of their marketplace activity.

**Implement:**

- Property count and property-status summary.
- Available, occupied, and pending room counts.
- Pending reservation count.
- Recent reservation requests.
- Property performance or occupancy summary using mock data.
- Quick actions for adding a property and reviewing reservations.
- Loading, empty, and error states.

**Verification:** Confirm dashboard figures are derived from mock records and all quick-action links resolve correctly.

**Commit boundary:** `feat: add landlord dashboard`

## Milestone 4: Property Management

**Purpose:** Let landlords review and edit their managed properties in the frontend.

**Implement:**

- Property list with search and status filtering.
- Property detail overview with address, pricing, amenities, rules, and verification state.
- Add-property form.
- Edit-property form.
- Draft-save behavior within the temporary session only.
- Clear distinction between draft, submitted, approved, and rejected states.
- Empty state when no properties exist.

**Verification:** Create and edit a mock property, confirm list/detail state updates within the session, and verify no persistence claims are shown.

**Commit boundary:** `feat: add landlord property management`

## Milestone 5: Room and Bedspace Inventory

**Purpose:** Manage room availability and occupancy details.

**Implement:**

- Room inventory view per property.
- Add and edit room forms.
- Room type, monthly price, capacity, occupants, amenities, gender policy, and availability status.
- Support private rooms, shared rooms, and bedspaces.
- Occupancy indicators and no-available-room states.
- Safe removal/archive interaction for mock records using an in-app confirmation UI; do not use browser `alert()` or `confirm()` dialogs.
- Use consistent in-app toast notifications for successful and failed room actions; do not use plain JavaScript alert messages.

**Verification:** Add, edit, and archive mock rooms. Confirm room counts and availability summaries update correctly, confirmation feedback is keyboard accessible, and no room workflow uses browser `alert()` or `confirm()` dialogs.

**Commit boundary:** `feat: add landlord room inventory`

## Milestone 6: Image Management UI

**Purpose:** Provide a realistic but frontend-only property image workflow.

**Implement:**

- Drag-and-drop and browse upload surface where supported by the browser.
- Local preview cards with meaningful alternative text.
- Reordering, primary-image selection, and removal interactions.
- Frontend validation for file type, file size, and maximum image count.
- Graceful fallback for broken remote and local preview images.
- Clear copy explaining that uploads are temporary demo behavior.

**Verification:** Test valid and invalid files, preview fallback, keyboard access, removal, reordering, and mobile layout.

**Commit boundary:** `feat: add landlord image management UI`

## Milestone 7: Reservation Management

**Purpose:** Allow landlords to review and respond to tenant reservation requests.

**Implement:**

- Reservation list with filters for pending, approved, declined, and cancelled.
- Reservation detail page with tenant, property, room, dates, occupants, message, and reference number.
- Approve and decline actions with confirmation UI.
- Optional landlord response note.
- Status timeline and clear action availability rules.
- Frontend-only success and error feedback.

**Verification:** Test every reservation status, approve/decline flows, invalid reservation IDs, modal keyboard controls, and state/count updates.

**Commit boundary:** `feat: add landlord reservation management`

## Milestone 8: Landlord Profile and Settings

**Purpose:** Complete the landlord account-facing experience.

**Implement:**

- Simple landlord profile form for name, contact details, and display information.
- Verification status section with informational copy.
- Notification preferences.
- Simple password and account-action sections consistent with the tenant settings page.
- Frontend-only labels for logout and account actions.

**Verification:** Validate profile fields, test settings interactions, confirm changes are temporary, and preserve the simplified tenant settings experience.

**Commit boundary:** `feat: add landlord profile and settings`

## Milestone 9: Responsive, Accessibility, and Regression Review

**Purpose:** Confirm the landlord portal is ready before backend integration.

**Review:**

- Desktop, tablet, and mobile layouts.
- Sticky sidebar/header behavior and mobile drawer behavior.
- Keyboard navigation and visible focus states.
- Semantic headings, landmarks, labels, and button/link distinction.
- Loading, empty, invalid-route, missing-image, and no-availability states.
- Property and reservation links.
- Preservation of public marketplace, authentication, and tenant portal behavior.

**Verification:** Run `npm.cmd run lint`, `npm.cmd run build`, route smoke tests for all landlord pages, invalid IDs, and existing public/auth/tenant routes. Confirm planning documents remain ignored and review the final Git diff.

**Commit boundary:** `chore: verify landlord portal phase`

## Definition of Done

- Landlord portal routes render responsively with a consistent Silong visual system.
- Mock services and TypeScript interfaces remain independent of Laravel.
- Property, room, image, and reservation workflows are understandable and frontend-only.
- No authentication, database, payment, or backend integration is included.
- Lint, build, route smoke tests, and accessibility-focused manual checks are complete.
