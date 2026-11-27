import { DIMENSIONS } from '../constants/dimensions';
import { RemoteThemeConfig } from '../types/config.types';
import { buildThemeColors, DEFAULT_REMOTE_THEME, ThemeColors } from './colors';
import { BORDER_RADIUS, SHADOWS, SPACING } from './spacing';
import { TYPOGRAPHY_SCALE } from './typography';

export interface AppTheme {
  colors: ThemeColors;
  spacing: typeof SPACING;
  borderRadius: typeof BORDER_RADIUS;
  shadows: typeof SHADOWS;
  typography: typeof TYPOGRAPHY_SCALE;
  dimensions: typeof DIMENSIONS;
  isFestival: boolean;
  festivalInfo?: RemoteThemeConfig['festival'];
  rawRemoteTheme: RemoteThemeConfig;
}

export function createAppTheme(
  remoteTheme: RemoteThemeConfig = DEFAULT_REMOTE_THEME,
): AppTheme {
  return {
    colors: buildThemeColors(remoteTheme),
    spacing: SPACING,
    borderRadius: BORDER_RADIUS,
    shadows: SHADOWS,
    typography: TYPOGRAPHY_SCALE,
    dimensions: DIMENSIONS,
    isFestival: Boolean(remoteTheme.festival),
    festivalInfo: remoteTheme.festival,
    rawRemoteTheme: remoteTheme,
  };
}

export const defaultAppTheme: AppTheme = createAppTheme(DEFAULT_REMOTE_THEME);
