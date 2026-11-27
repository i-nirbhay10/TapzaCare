import { Platform, TextStyle } from 'react-native';

export type TypographyVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'subtitle'
  | 'bodyLarge'
  | 'body'
  | 'bodySmall'
  | 'caption'
  | 'label'
  | 'button';

export const FONT_FAMILY = {
  regular: Platform.select({
    android: 'PlusJakartaSans-Regular',
    ios: 'PlusJakartaSans-Regular',
    default: 'Inter',
  }),
  medium: Platform.select({
    android: 'sans-serif-medium',
    ios: 'System',
    default: 'Inter-Medium',
  }),
  semiBold: Platform.select({
    android: 'sans-serif-medium',
    ios: 'System',
    default: 'Inter-SemiBold',
  }),
} as const;

/**
 * Refined, compact, modern healthcare typography scale inspired by Plus Jakarta Sans / Inter.
 * Uses balanced weights (400 regular, 500 medium, 600 semi-bold) instead of heavy bolding.
 */
export const TYPOGRAPHY_SCALE: Record<TypographyVariant, TextStyle> = {
  display: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: 19,
    lineHeight: 25,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  h1: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: 17,
    lineHeight: 23,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  h2: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  h3: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '600',
  },
  subtitle: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '500',
  },
  bodyLarge: {
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '400',
  },
  body: {
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: '400',
  },
  bodySmall: {
    fontSize: 11.5,
    lineHeight: 16,
    fontWeight: '400',
  },
  caption: {
    fontSize: 10.5,
    lineHeight: 14,
    fontWeight: '400',
  },
  label: {
    fontFamily: FONT_FAMILY.medium,
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '500',
    letterSpacing: 0.15,
  },
  button: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
};
