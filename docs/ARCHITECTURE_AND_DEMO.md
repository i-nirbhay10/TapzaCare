# Tapza Care — Real Android Device Demo Video, Screenshots & Architecture Guide

All screenshots and the demo video in this `/docs` directory were captured directly from a **real physical Android device (`ZD222HCZ64`, `720×1600`)** running the production-configured **Tapza Care (`com.tapzacare`)** React Native CLI application.

---

## 1. Real Android Device Demo Video

- **Video File:** [docs/tapza_care_demo.mp4](file:///d:/TapzaCare/docs/tapza_care_demo.mp4)
- **What the Demo Video Covers:**
  1. **Both Themes (`Normal Day v104` & `Festival Day – Eid v302`):**
     - Smooth scrolling on the Normal Day Home screen (collapsing sticky header, hero parallax, 2-column Essential Healthcare Services with bundled illustrations, Top Specialists carousel).
     - Live 1-tap runtime switch to **Eid Mode** (`v302`) in the sticky header — dynamically updating the Deep Emerald/Gold/Warm Cream palette, Eid Mubarak greeting banner, Crescent Moon hero artwork, reordered sections (`offer_strip` and `doctor_carousel` promoted), 3-column Eid Special Wellness Packages, and bottom navigation tabs (`Eid Care | Medicines | Appointments | Family`).
  2. **Booking Flow with Forced Network Failure (`HTTP 503`), Slot Conflict (`HTTP 409`) & Confirmation (`HTTP 201`):**
     - Switching Network Simulation in **Admin & Developer Settings** to **Forced Failure (`HTTP 503`)**, demonstrating `Config Source: CACHE (6 sections)` resilience and the inline `Unable to Load Doctors (HTTP 503 Service Unavailable)` error card with retry action.
     - Restoring `Normal (~250ms)` network mode, selecting **Dr. Ananya Reddy (Cardiologist)** at Tapza Care Clinic, Banjara Hills, Hyderabad, opening the gesture-driven **Slot Bottom Sheet**, triggering an **HTTP 409 Double-Booking Conflict** on `09:30 AM` (showing the inline conflict alert and marking `09:30 AM` as `Booked`), and confirming `10:00 AM` to reach the animated **Appointment Confirmed!** screen (`TZ-HYD-1043`).
  3. **Prescriptions & Independent Daily Medicine Reminders:**
     - Opening **Prescriptions & Reminders**, viewing **Today's Medicine Schedule** grouped by **Morning**, **Afternoon**, and **Night**, and marking Morning `Telmisartan (Telma 40mg)` and Morning `Ramipril (Cardace 2.5mg)` as **`✓ Taken`** (`2/5 doses taken today`) while Night `Ramipril (Cardace 2.5mg)` remains **`Mark as Taken`** independently.

---

## 2. Real Android Device Screenshots Gallery

### 2.1 Theme 1: Normal Day (`v104`) — Home Screen & 2-Column Service Grid
| Normal Day — Hero, Categories, Quick Actions & Offer Strip | Normal Day — Collapsing Header, 2-Column Services & Doctors |
| :---: | :---: |
| ![Normal Day Home Top](./screenshots/01_home_normal_theme.png) | ![Normal Day Services & Doctors](./screenshots/02_home_normal_services_and_doctors.png) |

### 2.2 Theme 2: Festival Day – Eid (`v302`) — Reordered Sections & 3-Column Wellness Packages
| Eid Theme — Eid Mubarak Banner, Promoted Offer & Shortcuts | Eid Theme — Promoted Specialists Carousel & 3-Column Packages |
| :---: | :---: |
| ![Eid Festival Home Top](./screenshots/03_home_eid_festival_theme.png) | ![Eid 3-Column Services & Doctors](./screenshots/04_home_eid_doctors_and_3col_services.png) |

### 2.3 Network Simulation & Forced Failure (`HTTP 503`) in the Booking Flow
| Admin Settings — Forced Failure (`HTTP 503`) & Cache Diagnostics | Booking Flow — Inline `HTTP 503` Error State & Retry CTA |
| :---: | :---: |
| ![Admin Settings Forced Failure](./screenshots/05_admin_settings_forced_failure.png) | ![Booking Forced Failure Error](./screenshots/06_booking_forced_failure_error.png) |

### 2.4 End-to-End Booking Flow, `HTTP 409 Conflict` & Animated Confirmation
| Hyderabad Specialists List | Doctor Details & Date Selector | Slot Bottom Sheet & `HTTP 409` Conflict | Booking Confirmed (`TZ-HYD-1043`) |
| :---: | :---: | :---: | :---: |
| ![Doctor List](./screenshots/07_doctor_list_hyderabad.png) | ![Doctor Details](./screenshots/08_doctor_details_ananya_reddy.png) | ![Slot Sheet 409 Conflict](./screenshots/09_slot_sheet_409_conflict.png) | ![Booking Success](./screenshots/10_booking_success_confirmed.png) |

### 2.5 Prescriptions & Independent Morning / Afternoon / Night Medicine Reminders
| Digital Prescriptions & Active Reminder Banner (`0/5 Taken`) | Morning Doses Marked `✓ Taken` (`2/5`) — Night Dose Independent |
| :---: | :---: |
| ![Prescriptions List](./screenshots/11_prescriptions_list.png) | ![Medicine Schedule Taken](./screenshots/12_medicine_reminders_schedule_taken.png) |

---

## 3. Data & State Flow Architecture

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

## 4. Technical Interview Cheat Sheet

1. **"How does the config-driven Home screen work?"**
   - [useHomeConfig.ts](file:///d:/TapzaCare/src/hooks/useHomeConfig.ts) → [configService.ts](file:///d:/TapzaCare/src/services/configService.ts) → [configValidator.ts](file:///d:/TapzaCare/src/utils/configValidator.ts).
   - `GET /config` returns a `LayoutConfig` JSON containing `version`, `theme`, `header`, `tabs`, and `sections`.
   - [HomeScreen.tsx](file:///d:/TapzaCare/src/screens/home/HomeScreen.tsx) renders an `Animated.FlatList` over visible sections, delegating each item to [SectionRenderer.tsx](file:///d:/TapzaCare/src/components/home/SectionRenderer.tsx) (`SECTION_REGISTRY`), which maps the 6 supported types and safely returns `null` for unknown types.
   - Each section is wrapped in [SectionContainer.tsx](file:///d:/TapzaCare/src/components/home/SectionContainer.tsx), rendering independent `color`, CSS `linear-gradient(...)`, or `image` backgrounds.

2. **"How is double-booking (`HTTP 409`) handled alongside optimistic UI?"**
   - In [useBooking.ts](file:///d:/TapzaCare/src/hooks/useBooking.ts), `onMutate` immediately sets `optimisticSlotId` and marks the slot unavailable in the TanStack Query cache so the patient sees instant reservation feedback inside [SlotBottomSheet.tsx](file:///d:/TapzaCare/src/components/booking/SlotBottomSheet.tsx) without falsely navigating to `BookingSuccessScreen`.
   - If [mockServer.ts](file:///d:/TapzaCare/src/api/mock/mockServer.ts) detects the slot in `bookedSlotIds`, it returns `HTTP 409 Conflict`. `onError` rolls back the optimistic state, displays the inline 409 banner, and refreshes the slot list so the taken slot shows `Booked`.

3. **"How are morning and night doses of the same medicine tracked separately?"**
   - `buildDoseCompletionKey()` in [prescriptionService.ts](file:///d:/TapzaCare/src/services/prescriptionService.ts) keys every completion in `AsyncStorage` as:
     ```ts
     `${prescriptionId}__${medicineId}__${date}__${timing}`
     ```
   - Marking `Ramipril (Cardace 2.5mg)` as taken in the **Morning** group only writes `rx_hyd_101__med_cardace_2_5__2026-11-28__morning`, leaving `rx_hyd_101__med_cardace_2_5__2026-11-28__night` untouched.
