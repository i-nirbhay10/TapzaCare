import { Dimensions } from 'react-native';

export const DIMENSIONS = {
  minTouchTarget: 48, // Exceeds 44pt accessibility requirement for older patients
  headerExpandedHeight: 132,
  headerCollapsedHeight: 68,
  headerScrollDistance: 64,
  cardMaxWidth: 520,
  threeColumnBreakpoint: 420,
} as const;

export function getScreenDimensions(): { width: number; height: number } {
  const { width, height } = Dimensions.get('window');
  return { width, height };
}

export function getServiceGridColumns(screenWidth: number): 2 | 3 {
  return screenWidth >= DIMENSIONS.threeColumnBreakpoint ? 3 : 2;
}
