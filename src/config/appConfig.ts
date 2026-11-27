import { NORMAL_LAYOUT_CONFIG } from '../api/mock/config.mock';
import { LayoutConfig } from '../types/config.types';

/**
 * Bundled last-resort fallback LayoutConfig.
 * Used only when GET /config fails AND no cached configuration exists in AsyncStorage.
 */
export const BUNDLED_FALLBACK_CONFIG: LayoutConfig = {
  ...NORMAL_LAYOUT_CONFIG,
  version: 100,
};
