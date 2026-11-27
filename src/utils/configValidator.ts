import {
  BaseSectionConfig,
  LayoutConfig,
  RemoteThemeConfig,
  SectionBackground,
  SupportedSectionType,
  TabConfig,
  TabScreenType,
} from '../types/config.types';

export const SUPPORTED_SECTION_TYPES: ReadonlySet<SupportedSectionType> =
  new Set<SupportedSectionType>([
    'hero_banner',
    'category_chips',
    'quick_actions',
    'service_grid',
    'doctor_carousel',
    'offer_strip',
  ]);

const VALID_TAB_SCREENS: ReadonlySet<TabScreenType> = new Set<TabScreenType>([
  'home',
  'bookings',
  'prescriptions',
  'profile',
]);

const VALID_BACKGROUND_KINDS = new Set(['color', 'gradient', 'image']);

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isSupportedSectionType(
  type: string,
): type is SupportedSectionType {
  return SUPPORTED_SECTION_TYPES.has(type as SupportedSectionType);
}

export function validateRemoteTheme(theme: unknown): theme is RemoteThemeConfig {
  if (!isRecord(theme)) {
    return false;
  }
  const requiredKeys: (keyof Omit<RemoteThemeConfig, 'festival'>)[] = [
    'primary',
    'secondary',
    'background',
    'surface',
    'textPrimary',
    'textSecondary',
    'accent',
  ];

  for (const key of requiredKeys) {
    if (!isNonEmptyString(theme[key])) {
      return false;
    }
  }

  if (theme.festival !== undefined) {
    if (!isRecord(theme.festival)) {
      return false;
    }
    if (
      !isNonEmptyString(theme.festival.name) ||
      !isNonEmptyString(theme.festival.greeting) ||
      !isNonEmptyString(theme.festival.bannerImageUrl)
    ) {
      return false;
    }
  }

  return true;
}

export function validateTabConfig(tab: unknown): tab is TabConfig {
  if (!isRecord(tab)) {
    return false;
  }
  return (
    isNonEmptyString(tab.id) &&
    isNonEmptyString(tab.label) &&
    isNonEmptyString(tab.icon) &&
    isNonEmptyString(tab.screen) &&
    VALID_TAB_SCREENS.has(tab.screen as TabScreenType)
  );
}

export function validateSectionBackground(
  bg: unknown,
): bg is SectionBackground {
  if (!isRecord(bg)) {
    return false;
  }
  return (
    isNonEmptyString(bg.kind) &&
    VALID_BACKGROUND_KINDS.has(bg.kind) &&
    isNonEmptyString(bg.value)
  );
}

export function validateSectionConfig(
  section: unknown,
): section is BaseSectionConfig {
  if (!isRecord(section)) {
    return false;
  }
  if (!isNonEmptyString(section.id) || !isNonEmptyString(section.type)) {
    return false;
  }
  if (!validateSectionBackground(section.background)) {
    return false;
  }
  if (!Array.isArray(section.items)) {
    return false;
  }
  return true;
}

export interface ConfigValidationResult {
  isValid: boolean;
  errors: string[];
  config?: LayoutConfig;
}

/**
 * Validates a remote LayoutConfig payload before rendering or caching.
 * Unknown section types are allowed in the payload (and safely ignored by SectionRenderer)
 * as long as the section structure itself (id, type, background, items array) is valid.
 */
export function validateLayoutConfig(payload: unknown): ConfigValidationResult {
  const errors: string[] = [];

  if (!isRecord(payload)) {
    return {
      isValid: false,
      errors: ['LayoutConfig must be a non-null object'],
    };
  }

  if (typeof payload.version !== 'number' || Number.isNaN(payload.version)) {
    errors.push('LayoutConfig.version must be a valid number');
  }

  if (!validateRemoteTheme(payload.theme)) {
    errors.push('LayoutConfig.theme is missing required color tokens');
  }

  if (!Array.isArray(payload.tabs) || payload.tabs.length === 0) {
    errors.push('LayoutConfig.tabs must be a non-empty array');
  } else {
    payload.tabs.forEach((tab, index) => {
      if (!validateTabConfig(tab)) {
        errors.push(`Invalid tab configuration at index ${index}`);
      }
    });
  }

  if (!Array.isArray(payload.sections)) {
    errors.push('LayoutConfig.sections must be an array');
  } else {
    payload.sections.forEach((section, index) => {
      if (!validateSectionConfig(section)) {
        errors.push(`Invalid section configuration at index ${index}`);
      }
    });
  }

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: [],
    config: payload as unknown as LayoutConfig,
  };
}

export interface ParsedLinearGradient {
  colors: string[];
  start: { x: number; y: number };
  end: { x: number; y: number };
}

/**
 * Parses a CSS `linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)` string
 * into React Native LinearGradient coordinates and hex/rgb color stops.
 */
export function parseCssLinearGradient(
  cssValue: string,
  fallbackColors: [string, string] = ['#F0FDF4', '#CCFBF1'],
): ParsedLinearGradient {
  const hexMatches = cssValue.match(/#[0-9A-Fa-f]{3,8}|rgba?\([^)]+\)/g);
  const colors =
    hexMatches && hexMatches.length >= 2 ? hexMatches : fallbackColors;

  const degMatch = cssValue.match(/(-?\d+(?:\.\d+)?)deg/i);
  const angleDeg = degMatch ? Number(degMatch[1]) : 135;
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;

  const start = {
    x: Number((0.5 - Math.cos(angleRad) * 0.5).toFixed(2)),
    y: Number((0.5 - Math.sin(angleRad) * 0.5).toFixed(2)),
  };
  const end = {
    x: Number((0.5 + Math.cos(angleRad) * 0.5).toFixed(2)),
    y: Number((0.5 + Math.sin(angleRad) * 0.5).toFixed(2)),
  };

  return { colors, start, end };
}
