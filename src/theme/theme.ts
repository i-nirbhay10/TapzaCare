import { DIMENSIONS } from '../constants/dimensions';
import { TypographyVariant } from '../constants/typography';
import { RemoteThemeConfig } from '../types/config.types';
import { buildThemeColors, DEFAULT_REMOTE_THEME, ThemeColors } from './colors';
import { BORDER_RADIUS, SHADOWS, SPACING } from './spacing';
import { TYPOGRAPHY_SCALE } from './typography';
import { TextStyle } from 'react-native';

export interface AppTheme {
  colors: ThemeColors;
  spacing: typeof SPACING;
  borderRadius: typeof BORDER_RADIUS;
  shadows: typeof SHADOWS;
  typography: Record<TypographyVariant, TextStyle>;
  dimensions: typeof DIMENSIONS;
  isFestival: boolean;
  festivalInfo?: RemoteThemeConfig['festival'];
  rawRemoteTheme: RemoteThemeConfig;
}

function buildScaledTypography(
  multiplier = 1,
): Record<TypographyVariant, TextStyle> {
  if (multiplier === 1) {
    return TYPOGRAPHY_SCALE;
  }
  const scaled = {} as Record<TypographyVariant, TextStyle>;
  (Object.keys(TYPOGRAPHY_SCALE) as TypographyVariant[]).forEach(key => {
    const base = TYPOGRAPHY_SCALE[key];
    scaled[key] = {
      ...base,
      fontSize: base.fontSize
        ? Math.round(base.fontSize * multiplier)
        : undefined,
      lineHeight: base.lineHeight
        ? Math.round(base.lineHeight * multiplier)
        : undefined,
    };
  });
  return scaled;
}

export function createAppTheme(
  remoteTheme: RemoteThemeConfig = DEFAULT_REMOTE_THEME,
): AppTheme {
  const scaleMultiplier = remoteTheme.typography?.scaleMultiplier ?? 1;

  return {
    colors: buildThemeColors(remoteTheme),
    spacing: SPACING,
    borderRadius: BORDER_RADIUS,
    shadows: SHADOWS,
    typography: buildScaledTypography(scaleMultiplier),
    dimensions: DIMENSIONS,
    isFestival: Boolean(remoteTheme.festival),
    festivalInfo: remoteTheme.festival,
    rawRemoteTheme: remoteTheme,
  };
}

export const defaultAppTheme: AppTheme = createAppTheme(DEFAULT_REMOTE_THEME);
