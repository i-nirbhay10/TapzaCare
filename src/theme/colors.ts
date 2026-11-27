import { RemoteThemeConfig } from '../types/config.types';

export interface ThemeColors {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  secondary: string;
  secondaryLight: string;
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceSubtle: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  accent: string;
  accentLight: string;
  border: string;
  borderStrong: string;
  success: string;
  successBackground: string;
  warning: string;
  warningBackground: string;
  error: string;
  errorBackground: string;
  info: string;
  infoBackground: string;
  overlay: string;
  skeletonBase: string;
  skeletonHighlight: string;
}

export const DEFAULT_REMOTE_THEME: RemoteThemeConfig = {
  primary: '#0F766E', // Trustworthy Healthcare Green / Deep Teal
  secondary: '#14B8A6', // Soft Teal
  background: '#F7FAF8', // Warm Off-White
  surface: '#FFFFFF', // Crisp White
  textPrimary: '#1E293B', // Dark Charcoal
  textSecondary: '#64748B', // Muted Grey
  accent: '#EA580C', // Gentle Coral / Warm Orange
};

export function buildThemeColors(remote: RemoteThemeConfig): ThemeColors {
  const isFestive = Boolean(remote.festival);
  return {
    primary: remote.primary,
    primaryLight: isFestive ? '#FEF3C7' : '#CCFBF1',
    primaryDark: isFestive ? '#7C2D12' : '#115E59',
    secondary: remote.secondary,
    secondaryLight: isFestive ? '#FFEDD5' : '#E0F2FE',
    background: remote.background,
    surface: remote.surface,
    surfaceElevated: '#FFFFFF',
    surfaceSubtle: isFestive ? '#FFF7ED' : '#F0FDF4',
    textPrimary: remote.textPrimary,
    textSecondary: remote.textSecondary,
    textMuted: '#94A3B8',
    textInverse: '#FFFFFF',
    accent: remote.accent,
    accentLight: isFestive ? '#FDE68A' : '#FFEDD5',
    border: isFestive ? '#FED7AA' : '#E2E8F0',
    borderStrong: isFestive ? '#FDBA74' : '#CBD5E1',
    success: '#15803D',
    successBackground: '#DCFCE7',
    warning: '#B45309',
    warningBackground: '#FEF3C7',
    error: '#B91C1C',
    errorBackground: '#FEE2E2',
    info: '#0369A1',
    infoBackground: '#E0F2FE',
    overlay: 'rgba(15, 23, 42, 0.55)',
    skeletonBase: '#E2E8F0',
    skeletonHighlight: '#F1F5F9',
  };
}
