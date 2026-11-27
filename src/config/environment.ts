import { ConfigVariant, NetworkSimulationMode } from '../types/config.types';

export const STORAGE_KEYS = {
  CACHED_LAYOUT_CONFIG: '@tapzacare/cached_layout_config_v1',
  DOSE_COMPLETIONS: '@tapzacare/dose_completions_v1',
  USER_LANGUAGE: '@tapzacare/user_language_v1',
  CONFIG_VARIANT: '@tapzacare/config_variant_v1',
  NETWORK_MODE: '@tapzacare/network_mode_v1',
  BOOKED_SLOTS: '@tapzacare/booked_slots_v1',
} as const;

export const NETWORK_LATENCY_MS: Record<NetworkSimulationMode, number> = {
  normal: 260,
  slow: 2200,
  failure: 380,
};

export const DEFAULT_CONFIG_VARIANT: ConfigVariant = 'normal';
export const DEFAULT_NETWORK_MODE: NetworkSimulationMode = 'normal';

export const PATIENT_PROFILE = {
  name: 'Ramesh Verma',
  age: 62,
  bloodGroup: 'B+',
  phone: '+91 98480 42110',
  location: 'Banjara Hills, Hyderabad',
  city: 'Hyderabad',
  uhid: 'TZ-HYD-2026-8841',
} as const;
