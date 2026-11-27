export type SectionBackgroundKind = 'color' | 'gradient' | 'image';

export interface SectionBackground {
  kind: SectionBackgroundKind;
  value: string;
}

export type TabScreenType = 'home' | 'bookings' | 'prescriptions' | 'profile';

export interface TabConfig {
  id: string;
  label: string;
  icon: string;
  screen: TabScreenType;
}

export interface FestivalThemeConfig {
  name: string;
  greeting: string;
  bannerImageUrl: string;
  decorativeMotif?: 'eid_crescent' | 'diwali_lamp';
}

export interface RemoteTypographyConfig {
  fontFamilyHeading?: string;
  fontFamilyBody?: string;
  scaleMultiplier?: number;
}

export interface RemoteHeaderConfig {
  brandTitle?: string;
  locationLabel?: string;
  searchPlaceholder?: string;
  greetingOverride?: string;
  patientName?: string;
  announcementText?: string;
}

export interface RemoteThemeConfig {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  typography?: RemoteTypographyConfig;
  festival?: FestivalThemeConfig;
}

export interface HeroBannerItem {
  id: string;
  patientName: string;
  headline?: string;
  subtitle: string;
  ctaLabel: string;
  ctaTarget: 'doctors' | 'prescriptions' | 'services';
  locationLabel: string;
  badgeText?: string;
  highlightMetric?: string;
  imageUrl?: string;
  artworkType?: 'medical_shield' | 'eid_crescent' | 'diwali_lamp' | 'family_care';
}

export interface CategoryChipItem {
  id: string;
  label: string;
  icon: string;
  specialtyFilter?: string;
  badge?: string;
  isActiveDefault?: boolean;
}

export type QuickActionTarget =
  | 'book_doctor'
  | 'prescriptions'
  | 'medicine_reminders'
  | 'family_members';

export interface QuickActionItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  target: QuickActionTarget;
  accentColor?: string;
  badgeText?: string;
}

export interface ServiceGridItem {
  id: string;
  name: string;
  priceInr: number;
  originalPriceInr?: number;
  icon: string;
  imageUrl?: string;
  promoBadge?: string;
  durationLabel?: string;
  specialtyFilter?: string;
}

export interface DoctorCarouselItem {
  id: string;
  doctorId: string;
  name: string;
  specialty: string;
  consultationFee: number;
  languages: string[];
  nextAvailableSlot: string;
  avatarUrl: string;
  experienceYears: number;
  rating: number;
  clinicArea: string;
}

export interface OfferStripItem {
  id: string;
  title: string;
  subtitle?: string;
  code?: string;
  icon?: string;
  ctaLabel?: string;
  ctaTarget?: 'doctors' | 'prescriptions';
}

export type SupportedSectionType =
  | 'hero_banner'
  | 'category_chips'
  | 'quick_actions'
  | 'service_grid'
  | 'doctor_carousel'
  | 'offer_strip';

export interface BaseSectionConfig {
  id: string;
  type: string;
  visible?: boolean;
  background: SectionBackground;
  title?: string;
  subtitle?: string;
  columns?: 2 | 3;
  items: unknown[];
}

export interface HeroBannerSection extends BaseSectionConfig {
  type: 'hero_banner';
  items: HeroBannerItem[];
}

export interface CategoryChipsSection extends BaseSectionConfig {
  type: 'category_chips';
  items: CategoryChipItem[];
}

export interface QuickActionsSection extends BaseSectionConfig {
  type: 'quick_actions';
  items: QuickActionItem[];
}

export interface ServiceGridSection extends BaseSectionConfig {
  type: 'service_grid';
  columns?: 2 | 3;
  items: ServiceGridItem[];
}

export interface DoctorCarouselSection extends BaseSectionConfig {
  type: 'doctor_carousel';
  items: DoctorCarouselItem[];
}

export interface OfferStripSection extends BaseSectionConfig {
  type: 'offer_strip';
  items: OfferStripItem[];
}

export type KnownSectionConfig =
  | HeroBannerSection
  | CategoryChipsSection
  | QuickActionsSection
  | ServiceGridSection
  | DoctorCarouselSection
  | OfferStripSection;

export interface LayoutConfig {
  version: number;
  theme: RemoteThemeConfig;
  header?: RemoteHeaderConfig;
  tabs: TabConfig[];
  sections: BaseSectionConfig[];
}

export type ConfigVariant = 'normal' | 'eid';
export type NetworkSimulationMode = 'normal' | 'slow' | 'failure';
