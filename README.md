# Tapza Care — Patient Healthcare Application

A production-quality, **config-driven React Native healthcare application** built for Indian patients, older adults, and their families in Hyderabad.

Inspired by modern quick-commerce discovery layouts (Zepto/Blinkit) while maintaining the calm, high-contrast visual trust of a medical product, **Tapza Care** enables patients to discover healthcare services, book specialist appointments with real-time slot conflict handling, view digital prescriptions, and track daily Morning/Afternoon/Night medicine doses.

---

## 1. Project Overview

- **Application Name:** Tapza Care (`com.tapzacare`)
- **Target Audience:** Indian patients and families, senior citizens, and multilingual users (**English**, **हिन्दी / Hindi**, **తెలుగు / Telugu**).
- **Core Architectural Highlight:** The entire Home experience, Header, and Bottom Tab navigation are driven dynamically by `GET /config` (`LayoutConfig`), supporting live runtime switching between **Normal Day** (`v104` in [normalConfig.ts](file:///d:/TapzaCare/src/api/mock/configs/normalConfig.ts)) and **Festival Day – Eid** (`v302` in [eidConfig.ts](file:///d:/TapzaCare/src/api/mock/configs/eidConfig.ts)) without any code modifications.
- **Real Android Device Demo Video & Screenshots (`/docs`):**
  - **Demo Video:** [docs/tapza_care_demo.mp4](file:///d:/TapzaCare/docs/tapza_care_demo.mp4)
  - **Screenshots & Walkthrough Guide:** [docs/ARCHITECTURE_AND_DEMO.md](file:///d:/TapzaCare/docs/ARCHITECTURE_AND_DEMO.md)
- **Installable Android APK (GitHub Release):**
  - **GitHub Releases Page:** https://github.com/i-nirbhay10/TapzaCare/releases/tag/v1.0.0
  - **Direct APK Download:** https://github.com/i-nirbhay10/TapzaCare/releases/download/v1.0.0/TapzaCare-v1.0.0-release.apk

---

## 1.1 Download & Install Steps (Standalone Android APK)

You can install and test **Tapza Care** directly on any Android phone without needing Android Studio, Node.js, or Metro Bundler:

### Option A — Direct Install on an Android Phone
1. Open the **[Tapza Care v1.0.0 GitHub Release](https://github.com/i-nirbhay10/TapzaCare/releases/tag/v1.0.0)** on your Android device (or download **[`TapzaCare-v1.0.0-release.apk`](https://github.com/i-nirbhay10/TapzaCare/releases/download/v1.0.0/TapzaCare-v1.0.0-release.apk)** directly).
2. Tap the downloaded `TapzaCare-v1.0.0-release.apk` notification or open it from your **Files / Downloads** app.
3. If prompted by Android (*"For your security, your phone is not allowed to install unknown apps from this source"*), tap **Settings → Allow from this source**, then tap **Install**.
4. If Google Play Protect shows an *"Unrecognized app developer"* prompt (since the APK is signed with the evaluation release key), tap **More details → Install anyway**.
5. Tap **Open** to launch **Tapza Care**. The bundled mock REST backend, all 16 local healthcare & Eid image assets, and `AsyncStorage` persistence work completely standalone offline and online.

### Option B — Install via ADB from a Computer
If your Android phone is connected via USB with **USB Debugging** enabled:
```bash
adb install -r TapzaCare-v1.0.0-release.apk
```

| Normal Day (`v104`) | Festival Day – Eid (`v302`) | Forced Failure (`HTTP 503`) | `HTTP 409` Slot Conflict | Medicine Reminders (`2/5 Taken`) |
| :---: | :---: | :---: | :---: | :---: |
| ![Normal Home](./docs/screenshots/01_home_normal_theme.png) | ![Eid Home](./docs/screenshots/03_home_eid_festival_theme.png) | ![Forced Failure](./docs/screenshots/06_booking_forced_failure_error.png) | ![409 Conflict](./docs/screenshots/09_slot_sheet_409_conflict.png) | ![Reminders](./docs/screenshots/12_medicine_reminders_schedule_taken.png) |

---

## 2. Features

1. **Config-Driven Home Screen (`GET /config`):**
   - Dynamic `SECTION_REGISTRY` and `SectionRenderer` supporting 6 distinct section types (`hero_banner`, `category_chips`, `quick_actions`, `service_grid`, `doctor_carousel`, `offer_strip`).
   - Supports optional section visibility (`visible?: boolean`), dynamic 2-column and 3-column `service_grid` layouts, active/inactive `category_chips` states, and service card imagery.
   - Safe forward-compatibility: unknown remote section types return `null` without crashing.
   - Independent section backgrounds (`color`, CSS `linear-gradient(...)` parsed into native `LinearGradient`, and `image` background bands with readable overlay & error fallback) creating distinct horizontal visual bands.
   - Collapsing sticky `HomeHeader` driven by `config.header` with a 1-tap **Normal ↔ Eid Mode** live switcher pill, time-of-day greeting, patient name, Hyderabad clinic location, and notification badge.
   - Subtle native-driver parallax on hero artwork and one-time viewport entrance animations.
2. **Normal Day & Festival Day – Eid Remote Configurations:**
   - **Normal Day (`v104` — [normalConfig.ts](file:///d:/TapzaCare/src/api/mock/configs/normalConfig.ts)):** Clean healthcare green/blue palette (`#0F766E` / `#0284C7`), medical shield artwork, 2-column service grid with clinical imagery, and standard section ordering.
   - **Festival Day – Eid (`v302` — [eidConfig.ts](file:///d:/TapzaCare/src/api/mock/configs/eidConfig.ts)):** Deep emerald (`#065F46`), metallic gold (`#D97706`), and warm cream (`#FFFDF7`) palette, Eid Mubarak greeting ribbon & golden Crescent Moon SVG artwork, reordered sections (`offer_strip` and `doctor_carousel` promoted), 3-column Eid Family Wellness packages, and festive tab labels/icons.
3. **3-Tier Config Caching & Offline Resilience:**
   - **Remote API → `AsyncStorage` Cache → Bundled Fallback Config**. A failed config fetch never leaves the home screen blank and automatically surfaces an `OfflineBanner` with retry capability.
4. **End-to-End Doctor Discovery & Gesture-Driven Slot Booking:**
   - Search and specialty filtering across Hyderabad specialists at **Tapza Care Clinic, Hyderabad** (Banjara Hills, Jubilee Hills, Madhapur).
   - Horizontal `DateSelector` with selected and disabled/closed date states.
   - Gesture-driven `SlotBottomSheet` (swipe-down to dismiss) with slots grouped into **Morning**, **Afternoon**, and **Evening**.
   - **Optimistic UI & HTTP 409 Conflict Handling:** Immediate optimistic slot holding on confirmation, authoritative server reconciliation, inline **HTTP 409 Conflict** recovery when a slot is already taken (plus a 1-tap *"Simulate Double-Booking (409)"* button in the bottom sheet), and an animated `BookingSuccessScreen`.
5. **Prescriptions & Independent Daily Medicine Dose Tracker:**
   - Digital prescription cards and detailed prescription views.
   - Daily schedule grouped into **Morning**, **Afternoon**, and **Night**.
   - Independent completion tracking persisted in `AsyncStorage` keyed by `${prescriptionId}__${medicineId}__${date}__${timing}` — marking a morning dose of a twice-daily medicine never marks the night dose as taken.
6. **Multilingual Localization (`en`, `hi`, `te`) & Admin/Developer Settings:**
   - Live runtime switcher for **Normal Day vs. Diwali Festival**, **Network Simulation (`Normal` / `Slow` / `Failure`)**, and **Language (`English` / `हिन्दी` / `తెలుగు`)** with live runtime diagnostics.

---

## 3. Technology Stack

- **Framework:** React Native CLI (`0.88.1`) with New Architecture (`newArchEnabled=true`) & Hermes (`hermesEnabled=true`)
- **Language:** TypeScript (`^6.0.3`) in strict mode (`"strict": true`, zero `any` shortcuts)
- **Navigation:** React Navigation v7 (`@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context`)
- **Server State & Caching:** TanStack Query v5 (`@tanstack/react-query`)
- **Persistence:** `@react-native-async-storage/async-storage`
- **Visuals & Gestures:** `react-native-linear-gradient`, `react-native-svg`, `react-native-gesture-handler`, React Native `Animated` (`useNativeDriver: true`) & `PanResponder`
- **Testing:** Jest (`^29.6.3`) & `react-test-renderer`

---

## 4. Installation Instructions

### Prerequisites
- **Node.js:** `>= 22.11.0`
- **JDK:** Java 17 (required by Android Gradle Plugin)
- **Android SDK:** Android Studio with `compileSdkVersion 37`, `buildToolsVersion 37.0.0`, NDK `27.1.12297006`

### Install Dependencies
```bash
cd TapzaCare
npm install
```

---

## 5. Android Run Instructions

1. Start an Android Emulator (or connect a physical Android device with USB Debugging enabled):
   ```bash
   adb devices
   ```
2. Start Metro Bundler:
   ```bash
   npm start
   ```
3. In a second terminal, build and launch the Android app:
   ```bash
   npm run android
   ```

---

## 6. Mock Backend Setup

Tapza Care uses a **bundled, stateful in-process Mock REST Server** ([src/api/mock/mockServer.ts](file:///d:/TapzaCare/src/api/mock/mockServer.ts)) accessed through a clean REST client ([src/api/client.ts](file:///d:/TapzaCare/src/api/client.ts)).

- **Zero External Process Required:** Because the mock REST router runs inside the JS bundle behind asynchronous Promises and configurable network delays, it works seamlessly on **Android Emulators**, **physical Android devices over USB/Wi-Fi**, and **standalone Release APKs** without needing `adb reverse` or LAN IP reconfiguration.
- *(Note: If you ever connect an external Express server in the future, Android Emulator maps host `localhost` to `http://10.0.2.2:<PORT>` and physical devices on the same Wi-Fi LAN use `http://<YOUR_MACHINE_LAN_IP>:<PORT>`).*

---

## 7. API Contracts

| Endpoint | Method | Query / Body | Success Response | Error / Conflict |
| :--- | :--- | :--- | :--- | :--- |
| `/config` | `GET` | — | `200 OK` (`LayoutConfig` v104 Normal or v208 Diwali) | `503 Service Unavailable` (in Failure mode) |
| `/doctors` | `GET` | — | `200 OK` (`Doctor[]` in Hyderabad) | `503 Service Unavailable` |
| `/slots` | `GET` | `?doctorId=doctor_1&date=2026-11-28` | `200 OK` (`TimeSlot[]` for Morning/Afternoon/Evening) | `503 Service Unavailable` |
| `/bookings` | `POST` | `{ "doctorId": "doctor_1", "slotId": "slot_..." }` | `201 Created` (`BookingRecord` with `TZ-HYD-XXXX`) | `409 Conflict` if slot is already booked; `503` on failure |
| `/prescriptions` | `GET` | — | `200 OK` (`Prescription[]` with multi-timing medicines) | `503 Service Unavailable` |

---

## 8. Folder Structure

```text
TapzaCare/
├── __tests__/
│   ├── App.test.tsx
│   ├── bookingState.test.ts        # 201 booking, 503 failure, 409 conflict & independent dose tests
│   ├── configValidation.test.ts    # Schema validation, gradient parser & 3-tier cache fallback tests
│   └── sectionRenderer.test.tsx    # All 6 section types + unknown/malformed section safety tests
├── src/
│   ├── api/
│   │   ├── client.ts
│   │   ├── endpoints.ts
│   │   └── mock/
│   │       ├── bookings.mock.ts
│   │       ├── config.mock.ts      # Complete Normal Day (v104) & Diwali Festival (v208) configs
│   │       ├── doctors.mock.ts     # Dr. Ananya Reddy, Dr. Rahul Sharma, Dr. Priya Nair, Dr. Arjun Rao
│   │       ├── mockServer.ts       # Stateful REST router with latency/failure & 409 conflict engine
│   │       ├── prescriptions.mock.ts
│   │       └── slots.mock.ts
│   ├── components/
│   │   ├── common/                 # AppButton, AppHeader, AppText, BottomSheet, EmptyState, ErrorState, Icon, LoadingIndicator, OfflineBanner, Skeleton
│   │   ├── home/                   # HomeHeader, SectionContainer, SectionRenderer, HeroBanner, CategoryChips, QuickActions, ServiceGrid, DoctorCarousel, OfferStrip
│   │   ├── booking/                # DoctorCard, DateSelector, SlotBottomSheet, SlotItem
│   │   └── prescription/           # PrescriptionCard, MedicineSchedule, MedicineDoseCard
│   ├── config/                     # appConfig.ts (bundled fallback), environment.ts
│   ├── constants/                  # dimensions.ts (48pt touch targets), typography.ts
│   ├── hooks/                      # useHomeConfig.ts, useDoctors.ts, useBooking.ts, usePrescriptions.ts
│   ├── localization/               # index.ts, en.json, hi.json, te.json
│   ├── navigation/                 # RootNavigator.tsx, TabNavigator.tsx, navigationTypes.ts
│   ├── screens/                    # home/, booking/, prescriptions/, profile/, settings/
│   ├── services/                   # configService.ts, doctorService.ts, bookingService.ts, prescriptionService.ts, storageService.ts
│   ├── store/                      # AppControlContext.tsx
│   ├── theme/                      # colors.ts, spacing.ts, typography.ts, theme.ts, ThemeProvider.tsx
│   ├── types/                      # config.types.ts, doctor.types.ts, booking.types.ts, prescription.types.ts, navigation.types.ts
│   └── utils/                      # configValidator.ts, dateUtils.ts, formatters.ts
├── docs/
│   └── ARCHITECTURE_AND_DEMO.md
├── AI_LOG.md
└── README.md
```

---

## 9. Architecture Decisions

1. **Strict Separation of Concerns:**
   - **UI Components (`src/components/`, `src/screens/`)** never import `apiClient` or `mockServer` for data fetching; they consume custom hooks (`useHomeConfig`, `useDoctors`, `useDoctorSlots`, `useCreateBooking`, `usePrescriptions`) and design tokens from `useAppTheme()`.
2. **Centralized Token-Driven Design System:**
   - All colors, spacing (`4pt/8pt` scale), radii, shadows, and typography variants derive from `ThemeProvider`, which merges the remote `LayoutConfig.theme` with semantic status tokens.
3. **Resilient Config Validation & Rendering:**
   - `validateLayoutConfig` verifies required root keys, theme colors, tab definitions, and section structures before caching or rendering.
   - `SectionRenderer` uses a strict `switch (section.type)` statement where unrecognized types return `null`.

---

## 10. Theme & Remote Config Switching (Normal Day vs. Diwali Festival)

Open **Profile → Admin & Developer Settings** (or tap the gear icon in the Home header):
- Select **Normal Day** (`v104`) or **Diwali Festival** (`v208`).
- Switching triggers a fresh `GET /config` request via TanStack Query and dynamically updates:
  1. **Theme Palette:** Calm Healthcare Teal (`#0F766E`) ↔ Festive Diwali Amber/Gold (`#B45309`).
  2. **Festival Greeting & Artwork:** Medical Shield ↔ Shubh Deepavali Greeting Ribbon & Diya Lamp artwork.
  3. **Section Ordering:** In Diwali mode, `offer_strip` and `doctor_carousel` move above `service_grid`, and `category_chips` moves to the bottom discovery band.
  4. **Section Items & Backgrounds:** Festive wellness packages (`Diwali Family Wellness Pack — ₹749`, `Senior Heart & Sugar Check — ₹599`) and distinct warm section gradients.
  5. **Bottom Navigation Tabs:** Dynamically updates tab labels and icons from `LayoutConfig.tabs`.

---

## 11. Network Simulation & Booking Conflict Testing

In **Admin & Developer Settings**:
- **Normal (`~250ms`):** Standard fast API response.
- **Slow 3G (`~2.2s`):** Demonstrates skeleton loaders (`HomeSkeleton`, `DoctorListSkeleton`, `PrescriptionListSkeleton`) and optimistic slot reservation holding states.
- **Forced Failure (`HTTP 503`):**
  - On the **Home Screen**, `configService` automatically falls back to the last valid `LayoutConfig` in `AsyncStorage` (or the bundled fallback) and shows the top `OfflineBanner`.
  - On **Doctor List / Slots / Booking / Prescriptions**, displays inline `ErrorState` cards with a working **Try Again** button.
- **Testing HTTP 409 Double-Booking Conflict:**
  - Open any doctor's details → select a date → select an available time slot in the bottom sheet.
  - Tap **"Simulate Double-Booking (409)"** (or book the same slot twice). The mock backend marks the slot as taken concurrently and returns `HTTP 409 Conflict`, rolling back the optimistic selection and displaying the inline conflict alert while refreshing available slots.

---

## 12. Testing Instructions

Run the TypeScript compiler check and Jest test suites:

```bash
npx tsc --noEmit
npm test -- --watchAll=false
```

Test suites located in `__tests__/`:
- `configValidation.test.ts`: Validates Normal & Diwali configs, rejects missing properties, permits unknown section types, tests CSS `linear-gradient` parsing, and tests the 3-tier `Remote → Cache → Fallback` pipeline.
- `sectionRenderer.test.tsx`: Verifies rendering of all 6 supported section types, confirms unknown section types return `null`, and confirms malformed sections do not crash.
- `bookingState.test.ts`: Verifies `HTTP 201` booking creation, `HTTP 409` double-booking conflict rejection, `HTTP 503` network failure rollback, and independent Morning vs. Night medicine dose tracking.

---

## 13. Build APK & GitHub Release Instructions

### Build Debug APK
```bash
cd android
./gradlew assembleDebug
```
Output APK: `android/app/build/outputs/apk/debug/app-debug.apk`

### Build Standalone Installable Release APK
```bash
cd android
./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a
```
Output APK: `android/app/build/outputs/apk/release/app-release.apk` (also copied to root as `TapzaCare-v1.0.0-release.apk`).

### Attach APK to a GitHub Release
1. Via **GitHub CLI (`gh`)**:
   ```bash
   git tag v1.0.0
   git push origin main --tags
   gh release create v1.0.0 TapzaCare-v1.0.0-release.apk --title "Tapza Care v1.0.0 (Android Release APK)" --notes "Standalone installable Android Release APK for Tapza Care with Normal Day & Eid Festival configs, booking conflict simulation, and daily medicine reminders."
   ```
2. Or via **GitHub Web UI**:
   - Go to https://github.com/i-nirbhay10/TapzaCare/releases/new
   - Choose tag `v1.0.0`, title **`Tapza Care v1.0.0`**, and drag-and-drop `TapzaCare-v1.0.0-release.apk` (located in the project root `d:\TapzaCare\TapzaCare-v1.0.0-release.apk`) into the **Attach binaries** box, then click **Publish release**.

---

## 14. Known Limitations

- Image URLs in mock data reference Unsplash medical/festival photography; when the device has no internet connection, `SectionContainer` and `DoctorCard` automatically fall back to themed solid surfaces and doctor initials avatars.
- The mock backend state for newly created bookings is stored in-memory for the active session (while `LayoutConfig`, language preference, and medicine dose completions are persisted across app restarts in `AsyncStorage`).

---

## 15. Features Intentionally Left Out

- **Native OS Push / Alarm Notifications (`notifee`):** Left out to avoid brittle native Android 14/15 exact-alarm permission prompts and Gradle C++ conflicts on React Native `0.88.1`; replaced with an in-app interactive Daily Medicine Reminder Banner & progress tracker inside the Prescriptions experience.
- **Real Payment Gateway Integration (Razorpay/UPI):** Out of scope for the assignment; bookings confirm directly through `POST /bookings` with INR fee summaries.

---

## 16. Honest Time Spent

- **Phase 1 (Inspection, Architecture, Design System & Localization):** ~1.5 hours
- **Phase 2 (Mock REST Backend, Normal/Diwali Configs, 3-Tier Cache & 409 Engine):** ~1.5 hours
- **Phase 3 (Config-Driven Home Screen, 6 Section Types, Collapsing Header & Gradients):** ~2.5 hours
- **Phase 4 (Doctor Discovery, Gesture Slot Bottom Sheet, Optimistic UI & Success Screen):** ~2.0 hours
- **Phase 5 (Prescriptions & Independent Morning/Afternoon/Night Dose Tracker):** ~1.5 hours
- **Phase 6 & 7 (Dynamic Tabs, Admin Settings, Jest Behavioral Tests & Build Verification):** ~1.5 hours
- **Total Engineering Time:** ~10.5 hours
