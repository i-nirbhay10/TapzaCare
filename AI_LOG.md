# Tapza Care — AI Development & Engineering Log (`AI_LOG.md`)

This document records the prompts, AI-assisted implementations, architectural decisions, code modifications, and rejected approaches during the engineering of **Tapza Care**.

---

## 1. Prompts & Iterative Workflow Used

Rather than generating a single monolithic code dump, development was structured into 7 verifiable engineering phases:

1. **Prompt 1 — Workspace Inspection & Compatibility Audit:**
   - *"Inspect the existing React Native CLI project and report: current React Native & TypeScript versions, installed dependencies, folder structure, Android compatibility considerations (RN 0.88.1, React 19.3.0, New Architecture, Kotlin 2.2.0, compileSdk 37), missing dependencies, recommended architecture, and phased implementation plan."*
2. **Prompt 2 — Phase 1: Design System, Tokens & Localization Engine:**
   - *"Create strict TypeScript domain models (`LayoutConfig`, discriminated section unions, Doctor, TimeSlot, BookingRecord, Prescription) and a centralized design system (`colors.ts`, `spacing.ts`, `typography.ts`, `ThemeProvider.tsx`) plus English/Hindi/Telugu localization (`en.json`, `hi.json`, `te.json`) with zero hardcoded UI tokens."*
3. **Prompt 3 — Phase 2: Mock REST Backend, Network Simulator & 3-Tier Config Cache:**
   - *"Build `mockServer.ts` and `configService.ts` supporting `GET /config`, `GET /doctors`, `GET /slots`, `POST /bookings`, and `GET /prescriptions` with Normal Day and Diwali Festival payloads, runtime latency/failure simulation (`normal`, `slow`, `failure`), server-side HTTP 409 double-booking protection, and a 3-tier fallback pipeline (Remote API → AsyncStorage Cache → Bundled Fallback)."*
4. **Prompt 4 — Phase 3: Zepto-Inspired Config-Driven Home Screen:**
   - *"Implement `SectionRenderer.tsx`, `SectionContainer.tsx` (supporting `color`, CSS `linear-gradient(...)`, and `ImageBackground`), sticky collapsing `HomeHeader.tsx`, and all 6 section types (`hero_banner` with parallax, `category_chips`, `quick_actions`, responsive 2/3-column `service_grid`, `doctor_carousel`, and `offer_strip`)."*
5. **Prompt 5 — Phase 4 & 5: Gesture-Driven Booking Flow & Independent Medicine Dose Tracker:**
   - *"Implement Doctor Listing, Doctor Details, horizontal `DateSelector`, gesture-driven `SlotBottomSheet` with optimistic holding feedback and inline HTTP 409 conflict recovery, animated `BookingSuccessScreen`, and `MedicineSchedule` tracking morning/afternoon/night doses independently in `AsyncStorage`."*
6. **Prompt 6 — Phase 6 & 7: Dynamic Bottom Tabs, Admin Settings & Behavioral Tests:**
   - *"Drive bottom navigation tabs dynamically from `LayoutConfig.tabs`, implement `SettingsScreen` for live switching of Normal/Diwali config, Network Mode, and Language, and write behavioral Jest tests for config validation, `SectionRenderer`, booking 409 conflicts, and independent dose completion."*

---

## 2. Major AI-Assisted Implementations & Substantial Modifications

| Module / Layer | Files Created / Modified | Engineering Purpose |
| :--- | :--- | :--- |
| **Config Validator & CSS Gradient Parser** | [configValidator.ts](file:///d:/TapzaCare/src/utils/configValidator.ts) | Runtime validation of remote `LayoutConfig` schema and regex/trigonometric parsing of CSS `linear-gradient(deg, #hex ...)` strings into React Native `LinearGradient` start/end vectors and color stops. |
| **Resilient Config Pipeline** | [configService.ts](file:///d:/TapzaCare/src/services/configService.ts), [useHomeConfig.ts](file:///d:/TapzaCare/src/hooks/useHomeConfig.ts) | Fetches `GET /config`, validates schema, persists valid config to `AsyncStorage`, falls back to cached config on network error, and falls back to [appConfig.ts](file:///d:/TapzaCare/src/config/appConfig.ts) if cache is empty. |
| **Dynamic Section Registry Engine** | [SectionRenderer.tsx](file:///d:/TapzaCare/src/components/home/SectionRenderer.tsx), [SectionContainer.tsx](file:///d:/TapzaCare/src/components/home/SectionContainer.tsx) | Strongly-typed `SECTION_REGISTRY` dispatcher rendering `hero_banner`, `category_chips`, `quick_actions`, `service_grid`, `doctor_carousel`, and `offer_strip` inside independent horizontal background bands while respecting `section.visible !== false` and returning `null` for unknown section types. |
| **Separate Normal Day & Eid Configurations** | [normalConfig.ts](file:///d:/TapzaCare/src/api/mock/configs/normalConfig.ts), [eidConfig.ts](file:///d:/TapzaCare/src/api/mock/configs/eidConfig.ts), [mockServer.ts](file:///d:/TapzaCare/src/api/mock/mockServer.ts) | Separate modular configuration files for Normal Day (`v104`) and Festival Day – Eid (`v302`, Deep Emerald `#065F46`, Gold `#D97706`, Warm Cream `#FFFDF7`), simulating network latency (`260ms` / `2200ms` / `HTTP 503`), and enforcing atomic slot reservation (`HTTP 201` on first booking, `HTTP 409` on duplicate booking). |
| **Optimistic Booking & Gesture Bottom Sheet** | [BottomSheet.tsx](file:///d:/TapzaCare/src/components/common/BottomSheet.tsx), [SlotBottomSheet.tsx](file:///d:/TapzaCare/src/components/booking/SlotBottomSheet.tsx), [useBooking.ts](file:///d:/TapzaCare/src/hooks/useBooking.ts) | `PanResponder` + native-driver `Animated` bottom sheet with swipe-down dismissal, immediate optimistic slot holding via TanStack Query `onMutate`, rollback on `409 Conflict`, and a 1-tap conflict simulator button. |
| **Granular Dose Tracker** | [prescriptionService.ts](file:///d:/TapzaCare/src/services/prescriptionService.ts), [MedicineSchedule.tsx](file:///d:/TapzaCare/src/components/prescription/MedicineSchedule.tsx) | Composite key `${prescriptionId}__${medicineId}__${date}__${timing}` persisted in `AsyncStorage` so a twice-daily medicine tracks Morning and Night completion independently. |
| **Android Native Activity Fix** | [MainActivity.kt](file:///d:/TapzaCare/android/app/src/main/java/com/tapzacare/MainActivity.kt) | Added `override fun onCreate(savedInstanceState: Bundle?) { super.onCreate(null) }` required by `react-native-screens` on Android to prevent fragment state restoration crashes. |

---

## 3. Key Architectural Decisions

1. **Bundled In-Process Mock REST Server Behind a Standard REST Client (`apiClient`):**
   - Instead of requiring a separate Node/Express process over `10.0.2.2` (which breaks when testing an APK on a physical Android phone outside the laptop's Wi-Fi or firewall), `apiClient` routes `GET /config`, `GET /doctors`, `GET /slots`, `POST /bookings`, and `GET /prescriptions` through `mockServer.ts`.
   - This preserves exact REST semantics, query params, request bodies, latency profiles, and HTTP status codes (`200`, `201`, `400`, `404`, `409`, `503`) while working out-of-the-box in debug, release APK, and Jest tests.
2. **Native-Driver `Animated` + `PanResponder` over Heavy C++ Worklet Libraries on RN `0.88.1`:**
   - The project uses bleeding-edge **React Native `0.88.1`** with **React `19.3.0`**, **New Architecture (`newArchEnabled=true`)**, and **Kotlin `2.2.0` / `compileSdk 37`**.
   - Using React Native's built-in `Animated` (`useNativeDriver: true`) and `PanResponder` for the collapsing header, hero parallax, section entrance transitions, gesture bottom sheet, and success checkmark runs animations on the native UI thread at 60fps while guaranteeing 100% C++/Gradle build stability on RN `0.88.1`.
3. **SVG Icon & Artwork System (`react-native-svg`):**
   - Rather than relying on legacy `.ttf` icon fonts that frequently show `[?]` boxes on Android when Gradle asset linking changes, [Icon.tsx](file:///d:/TapzaCare/src/components/common/Icon.tsx) and [HeroBanner.tsx](file:///d:/TapzaCare/src/components/home/HeroBanner.tsx) render crisp vector SVG paths (including custom Medical Shield and Diwali Diya Lamp illustrations).

---

## 4. Approaches Rejected and Why

| Rejected Approach | Why It Was Rejected |
| :--- | :--- |
| **Implementing Diwali Festival as a local boolean color toggle** | Violates config-driven architecture. Instead, `DIWALI_LAYOUT_CONFIG` (`v208`) is a complete remote payload from `GET /config` that changes theme colors, festival banner metadata, bottom tab labels/icons, section ordering (`offer_strip` and `doctor_carousel` promoted above `service_grid`), festival-specific wellness packages, and section background gradients/images. |
| **Storing medicine completion as `medicine.isTaken: boolean`** | A single boolean per medicine would mark both Morning and Night doses as taken when a patient taps Morning. We rejected this in favor of a composite key `${prescriptionId}__${medicineId}__${date}__${timing}` in `AsyncStorage`. |
| **Navigating to `BookingSuccessScreen` optimistically before `POST /bookings` resolves** | Falsely confirming a medical appointment before the server checks for slot conflicts is dangerous UX. Instead, optimistic UI immediately highlights the held slot and displays a *"Holding slot with Tapza Care Clinic..."* status banner, then navigates to `BookingSuccessScreen` only after `HTTP 201` confirmation (or rolls back inline on `HTTP 409`). |
| **Using `Alert.alert()` for network or booking errors** | Disruptive and inaccessible for older patients. Replaced with inline [ErrorState.tsx](file:///d:/TapzaCare/src/components/common/ErrorState.tsx), [OfflineBanner.tsx](file:///d:/TapzaCare/src/components/common/OfflineBanner.tsx), and inline 409 conflict banners inside [SlotBottomSheet.tsx](file:///d:/TapzaCare/src/components/booking/SlotBottomSheet.tsx). |
