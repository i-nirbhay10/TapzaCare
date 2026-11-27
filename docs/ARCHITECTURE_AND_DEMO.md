# Tapza Care — Architecture Notes, Interview Guide & Demo Walkthrough

This directory contains architectural reference notes and instructions for capturing screenshots and recording the demo video.

---

## 1. Data & State Flow Architecture

```mermaid
flowchart TD
    UI["Screens & Section Components"] --> Hooks["Custom Hooks (useHomeConfig, useDoctors, useBooking, usePrescriptions)"]
    Hooks --> TQ["TanStack Query Cache & Optimistic Mutations"]
    TQ --> Services["Domain Services (configService, doctorService, bookingService, prescriptionService)"]
    Services --> Client["REST API Client (src/api/client.ts)"]
    Client --> MockServer["Stateful Mock Backend (src/api/mock/mockServer.ts)"]
    Services --> Storage["AsyncStorage (3-Tier Config Cache & Granular Dose Completion)"]
    Services --> Context["AppControlContext & ThemeProvider"]
    Context --> UI
```

---

## 2. Quick Technical Interview Cheat Sheet (How to Explain Key Modules)

1. **"How does the config-driven Home screen work?"**
   - Point to [useHomeConfig.ts](file:///d:/TapzaCare/src/hooks/useHomeConfig.ts) → [configService.ts](file:///d:/TapzaCare/src/services/configService.ts) → [configValidator.ts](file:///d:/TapzaCare/src/utils/configValidator.ts).
   - `GET /config` returns a `LayoutConfig` JSON containing `version`, `theme`, `tabs`, and `sections`.
   - `validateLayoutConfig()` verifies required fields before caching in `AsyncStorage`.
   - [HomeScreen.tsx](file:///d:/TapzaCare/src/screens/home/HomeScreen.tsx) renders an `Animated.FlatList` over `config.sections`, delegating each item to [SectionRenderer.tsx](file:///d:/TapzaCare/src/components/home/SectionRenderer.tsx).
   - `SectionRenderer` switches on `section.type` across the 6 supported types and returns `null` for unknown types.
   - Each section is wrapped in [SectionContainer.tsx](file:///d:/TapzaCare/src/components/home/SectionContainer.tsx), which parses `background.kind` (`color`, CSS `linear-gradient`, or `image`) so every section renders as an independent horizontal visual band.

2. **"How does the Normal Day vs. Diwali Festival switch work without code changes?"**
   - Point to [config.mock.ts](file:///d:/TapzaCare/src/api/mock/config.mock.ts).
   - Both `NORMAL_LAYOUT_CONFIG` (`v104`) and `DIWALI_LAYOUT_CONFIG` (`v208`) conform to the exact same `LayoutConfig` TypeScript interface.
   - When the user switches the variant in [SettingsScreen.tsx](file:///d:/TapzaCare/src/screens/settings/SettingsScreen.tsx), we simply invalidate the `['homeConfig']` query. The new payload updates `ThemeProvider` colors, hero artwork (`medical_shield` vs `diwali_lamp`), section order, service items, and bottom navigation tabs.

3. **"How is double-booking (HTTP 409) handled with optimistic UI?"**
   - Point to [useBooking.ts](file:///d:/TapzaCare/src/hooks/useBooking.ts) and [mockServer.ts](file:///d:/TapzaCare/src/api/mock/mockServer.ts).
   - In `useCreateBooking()`, `onMutate` immediately sets `optimisticSlotId` and marks the slot unavailable in the TanStack Query cache so the user sees instant feedback (*"Holding slot with Tapza Care Clinic..."*) inside [SlotBottomSheet.tsx](file:///d:/TapzaCare/src/components/booking/SlotBottomSheet.tsx).
   - We **never** navigate to `BookingSuccessScreen` inside `onMutate`.
   - If `mockServer.handlePost('/bookings')` sees the slot in `bookedSlotIds`, it throws `ApiHttpError(409, ..., 'SLOT_CONFLICT')`.
   - `onError` rolls back the optimistic snapshot, sets `conflictError`, and invalidates `['slots']` so the patient sees the inline 409 alert and can immediately pick another open slot.

4. **"How are morning and night doses of the same medicine tracked separately?"**
   - Point to `buildDoseCompletionKey()` in [prescriptionService.ts](file:///d:/TapzaCare/src/services/prescriptionService.ts):
     ```ts
     `${prescriptionId}__${medicineId}__${date}__${timing}`
     ```
   - Because `timing` (`'morning' | 'afternoon' | 'night'`) is part of the storage key in `AsyncStorage`, marking `Ramipril (Cardace 2.5mg)` as taken in the Morning group only sets `rx_hyd_101__med_cardace_2_5__2026-11-28__morning`, leaving the Night dose untouched.

---

## 3. Recommended Demo Video Recording Script (2–3 Minutes)

1. **0:00 – 0:35 | Config-Driven Home Screen (Normal Day):**
   - Show the sticky header with greeting and Banjara Hills, Hyderabad location.
   - Scroll down smoothly to demonstrate the collapsing sticky header, hero parallax, distinct section backgrounds (gradient hero, white category chips, soft green quick actions, dark teal offer strip, 2/3-column service grid, image-backed doctor carousel).
2. **0:35 – 1:05 | Runtime Switch to Diwali Festival & Language Switch:**
   - Tap the Settings gear icon in the Home header.
   - Switch from **Normal Day** to **Diwali Festival** (`v208`) and switch Language to **हिन्दी** or **తెలుగు** (and back to English).
   - Return to Home: highlight the warm Diwali theme, Shubh Deepavali banner & Diya artwork, reordered sections, Diwali wellness packages, and updated bottom tab labels.
3. **1:05 – 1:45 | Booking Flow, HTTP 409 Conflict & Success Screen:**
   - Tap **Book a Doctor** → filter/select **Dr. Ananya Reddy (Cardiologist)**.
   - Tap a date in the horizontal `DateSelector` to open the gesture-driven `SlotBottomSheet`.
   - Select `10:00 AM` and tap **"Simulate Double-Booking (409)"** to demonstrate the inline HTTP 409 Conflict recovery.
   - Select `11:15 AM` and tap **Confirm Appointment** to show the optimistic holding banner followed by the animated `BookingSuccessScreen` with booking ID `TZ-HYD-1043`.
4. **1:45 – 2:15 | Prescriptions & Independent Morning/Night Dose Tracking:**
   - Open the **Prescriptions** tab → open **Dr. Ananya Reddy's Prescription**.
   - Tap `Ramipril (Cardace 2.5mg)` in the **Morning** section to mark it as **Taken** — point out that `Ramipril` in the **Night** section remains **Mark as Taken** and the progress counter increments by 1.
5. **2:15 – 2:40 | Network Failure & Offline Cache Resilience:**
   - Open **Admin & Developer Settings** → set Network Mode to **Forced Failure (HTTP 503)** → tap **Force Refetch GET /config**.
   - Show that `Config Source` switches to **CACHE** and the Home screen remains 100% functional with the top `OfflineBanner`.
