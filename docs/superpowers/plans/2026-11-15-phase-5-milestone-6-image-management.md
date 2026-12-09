# Phase 5 Milestone 6 Image Management UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task with review checkpoints.

**Goal:** Add a polished, frontend-only image management workflow for landlord properties with local previews, ordering, primary-image selection, validation, and graceful fallbacks.

**Architecture:** Keep image state inside the existing landlord provider/session boundary and represent browser-selected files as temporary object URLs only while the page session is active. Reuse the existing property image shape and property cards/gallery, with no server upload, database persistence, localStorage, or Laravel-specific code. Keep image interactions isolated in `features/landlord/components/ImageUploadPanel.tsx` and expose small provider actions for add, remove, reorder, and primary selection.

**Tech Stack:** Next.js App Router, React 19, TypeScript, Mantine, Phosphor Icons, existing Silong theme, CSS Modules/global styles, and the browser File/URL APIs.

**Spec:** `PHASE-5-LANDLORD-PORTAL-MILESTONES.md`, Milestone 6: Image Management UI.

## Global Constraints

- Do not implement Laravel API integration, authentication, authorization, tokens, database persistence, or server-side file uploads.
- Do not use localStorage as a replacement for backend persistence.
- Do not use browser `alert()` or `confirm()` dialogs; use accessible in-app confirmation UI and toast notifications.
- Keep uploads temporary and clearly label them as frontend-only demo behavior.
- Validate accepted file types, maximum file size, and maximum image count before adding a preview.
- Revoke object URLs when previews are removed or the owning component unmounts.
- Every image must have meaningful alternative text and a visible fallback when loading fails.
- Preserve existing public marketplace, authentication, tenant portal, map, and room inventory behavior.

---

### Task 1: Define temporary image state and provider actions

**Files:**
- Modify: `features/landlord/types.ts`
- Modify: `features/landlord/LandlordPortalProvider.tsx`
- Modify: `features/landlord/data/landlordMockData.ts` only if the existing mock image shape needs alignment

**Interfaces:**
- `LandlordImageDraft` contains a stable temporary ID, preview URL, alt text, file name, optional file size, and `isPrimary`.
- `addPropertyImages(propertyId: string, images: LandlordImageDraft[]): void` adds accepted previews without exceeding the property image limit.
- `removePropertyImage(propertyId: string, imageId: string): void` removes one temporary image and promotes another image when the primary image is removed.
- `reorderPropertyImages(propertyId: string, imageIds: string[]): void` preserves only known IDs and updates display order.
- `setPrimaryPropertyImage(propertyId: string, imageId: string): void` marks exactly one image as primary.

- [ ] **Step 1: Inspect the existing property image type, provider state, property forms, gallery, and card image fallback behavior.**

- [ ] **Step 2: Add the smallest temporary image draft type needed by the landlord workflow without changing the public `Property` contract unnecessarily.**

- [ ] **Step 3: Add provider actions with immutable updates and deterministic primary-image behavior.**

- [ ] **Step 4: Ensure provider cleanup does not claim persistence and does not retain object URLs after the session-owned preview is removed.**

- [ ] **Step 5: Run `npm.cmd run lint`.**

### Task 2: Build the upload and preview panel

**Files:**
- Create: `features/landlord/components/ImageUploadPanel.tsx`
- Modify: `features/landlord/components/LandlordPropertyForm.tsx` or the property edit surface where images belong
- Modify: `app/globals.css` or the feature stylesheet used by landlord components

**Interfaces:**
- The panel accepts the property ID, current temporary images, and provider action callbacks.
- The panel supports click-to-browse and drag-and-drop where supported, while retaining a keyboard-accessible file input.

- [ ] **Step 1: Render a labelled upload region with a real hidden file input, visible browse action, drag-over state, accepted-format copy, and frontend-only explanation.**

- [ ] **Step 2: Convert accepted files to object URLs, generate meaningful default alt text from the file name, and show preview cards.**

- [ ] **Step 3: Add an explicit fallback card for failed preview loads with a retry/removal action; do not allow a broken image to collapse the card layout.**

- [ ] **Step 4: Add visible validation feedback for unsupported MIME types, files over the size limit, and attempts beyond the maximum image count.**

- [ ] **Step 5: Add success/error toast feedback while keeping important validation messages in the panel itself.**

- [ ] **Step 6: Confirm no browser `alert()` or `confirm()` calls are present in the image workflow.**

### Task 3: Add ordering, primary image, and removal interactions

**Files:**
- Modify: `features/landlord/components/ImageUploadPanel.tsx`
- Modify: `features/landlord/components/LandlordPropertyForm.tsx`
- Modify: `app/globals.css` or the feature stylesheet

- [ ] **Step 1: Add keyboard-accessible move-left/move-right or move-up/move-down controls so ordering does not depend on drag-and-drop.**

- [ ] **Step 2: Add a primary-image control that is a button with an accessible pressed/selected state and a clear visual label.**

- [ ] **Step 3: Add an in-app confirmation modal before removal only when removal could surprise the user; show a success toast after removal.**

- [ ] **Step 4: Keep all touch targets at least 44px and ensure the preview grid stacks cleanly on mobile.**

- [ ] **Step 5: Verify object URLs are revoked after removal and component cleanup.**

### Task 4: Connect image state to marketplace-facing visuals

**Files:**
- Modify: `components/properties/PropertyCard.tsx`
- Modify: `app/properties/[slug]/page.tsx`
- Modify: `features/landlord/components/LandlordPropertyDetailsContent.tsx`

- [ ] **Step 1: Use the selected primary image first in landlord property summaries and preserve a graceful fallback when no image exists.**

- [ ] **Step 2: Keep public marketplace images sourced from the shared property data and do not expose temporary landlord object URLs as durable marketplace data.**

- [ ] **Step 3: Ensure public gallery and cards retain meaningful alt text and stable dimensions when a remote image fails.**

- [ ] **Step 4: Display clear empty-image copy where a property has no images, without implying that an upload was saved remotely.**

### Task 5: Verify Milestone 6

**Files:**
- Review: all files changed in Tasks 1–4
- Review: `PHASE-5-LANDLORD-PORTAL-MILESTONES.md`

- [ ] **Step 1: Run `npm.cmd run lint`.**

- [ ] **Step 2: Run `npm.cmd run build`.**

- [ ] **Step 3: Smoke-test landlord property list, property detail, new property, edit property, and room inventory routes.**

- [ ] **Step 4: Manually test valid files, invalid types, oversized files, maximum-count enforcement, broken preview fallback, primary selection, reordering, removal, keyboard controls, and mobile layout.**

- [ ] **Step 5: Search the image workflow for browser dialog calls and confirm no `alert(` or `confirm(` usage remains.**

- [ ] **Step 6: Run `git diff --check` and confirm no planning documents or unrelated files were changed unexpectedly.**

## Definition of Done

- Landlords can preview, order, select, and remove temporary property images in the frontend.
- File validation, fallback rendering, meaningful alt text, and keyboard-accessible controls are present.
- Success and failure feedback uses in-app UI, never plain JavaScript dialogs.
- No upload endpoint, database, authentication, payment, or Laravel integration is included.
- Lint, build, route smoke checks, and manual responsive/accessibility checks are complete.
