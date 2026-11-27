import { ImageSourcePropType } from 'react-native';

export const LOCAL_IMAGES = {
  // Doctor Portraits
  doctor_ananya: require('./doctor_ananya.png') as ImageSourcePropType,
  doctor_rahul: require('./doctor_rahul.png') as ImageSourcePropType,
  doctor_priya: require('./doctor_priya.png') as ImageSourcePropType,
  doctor_arjun: require('./doctor_arjun.png') as ImageSourcePropType,

  // Healthcare Services & Packages
  service_consultation: require('./service_consultation.png') as ImageSourcePropType,
  service_lab_test: require('./service_lab_test.png') as ImageSourcePropType,
  service_full_body: require('./service_full_body.png') as ImageSourcePropType,
  service_dental: require('./service_dental.png') as ImageSourcePropType,
  service_vaccine: require('./service_vaccine.png') as ImageSourcePropType,
  service_pharmacy: require('./service_pharmacy.png') as ImageSourcePropType,
  service_heart_care: require('./service_heart_care.png') as ImageSourcePropType,
  service_eid_wellness: require('./service_eid_wellness.png') as ImageSourcePropType,

  // Hero & Section Background Banners
  hero_normal: require('./hero_normal.png') as ImageSourcePropType,
  hero_eid: require('./hero_eid.png') as ImageSourcePropType,
  section_bg_clinic: require('./section_bg_clinic.png') as ImageSourcePropType,
  section_bg_eid: require('./section_bg_eid.png') as ImageSourcePropType,
} as const;

export type LocalImageKey = keyof typeof LOCAL_IMAGES;

/**
 * Resolves a config image key or URL into a React Native ImageSourcePropType.
 * Prioritizes bundled `require(...)` assets from `src/assets/images/` for instant,
 * offline-safe rendering on Android while still supporting remote HTTP(S) URLs.
 */
export function resolveImageSource(
  value?: string,
  fallbackKey: LocalImageKey = 'service_consultation',
): ImageSourcePropType {
  if (!value) {
    return LOCAL_IMAGES[fallbackKey];
  }

  if (value in LOCAL_IMAGES) {
    return LOCAL_IMAGES[value as LocalImageKey];
  }

  // Map known doctor / service / banner substrings to bundled require() images
  const lower = value.toLowerCase();
  if (lower.includes('1559839734') || lower.includes('ananya')) {
    return LOCAL_IMAGES.doctor_ananya;
  }
  if (lower.includes('1622253692010') || lower.includes('rahul')) {
    return LOCAL_IMAGES.doctor_rahul;
  }
  if (lower.includes('1594824476967') || lower.includes('priya')) {
    return LOCAL_IMAGES.doctor_priya;
  }
  if (lower.includes('1537368910025') || lower.includes('arjun')) {
    return LOCAL_IMAGES.doctor_arjun;
  }
  if (lower.includes('1564121211835') || lower.includes('eid')) {
    return LOCAL_IMAGES.hero_eid;
  }
  if (lower.includes('1576091160550')) {
    return LOCAL_IMAGES.section_bg_clinic;
  }
  if (lower.includes('1584515979956')) {
    return LOCAL_IMAGES.service_consultation;
  }
  if (lower.includes('1579154204601')) {
    return LOCAL_IMAGES.service_lab_test;
  }
  if (lower.includes('1505751172876')) {
    return LOCAL_IMAGES.service_full_body;
  }
  if (lower.includes('1588776814546')) {
    return LOCAL_IMAGES.service_dental;
  }
  if (lower.includes('1615631648086')) {
    return LOCAL_IMAGES.service_vaccine;
  }
  if (lower.includes('1587854692152')) {
    return LOCAL_IMAGES.service_pharmacy;
  }
  if (lower.includes('1576091160399')) {
    return LOCAL_IMAGES.hero_normal;
  }

  if (value.startsWith('http://') || value.startsWith('https://')) {
    return { uri: value };
  }

  return LOCAL_IMAGES[fallbackKey];
}
