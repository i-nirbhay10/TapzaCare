import { Dimensions } from 'react-native';

export const DIMENSIONS = {
  minTouchTarget: 36,
  headerExpandedHeight: 92,
  headerCollapsedHeight: 52,
  headerScrollDistance: 44,
  cardMaxWidth: 500,
  threeColumnBreakpoint: 410,
} as const;

export function getScreenDimensions(): { width: number; height: number } {
  const { width, height } = Dimensions.get('window');
  return { width, height };
}

export function getServiceGridColumns(screenWidth: number): 2 | 3 {
  return screenWidth >= DIMENSIONS.threeColumnBreakpoint ? 3 : 2;
}
