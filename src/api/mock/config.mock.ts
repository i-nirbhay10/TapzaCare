import { ConfigVariant, LayoutConfig } from '../../types/config.types';
import { EID_LAYOUT_CONFIG } from './configs/eidConfig';
import { NORMAL_LAYOUT_CONFIG } from './configs/normalConfig';

export { NORMAL_LAYOUT_CONFIG, EID_LAYOUT_CONFIG };

// Backwards-compatible alias for any external caller
export const DIWALI_LAYOUT_CONFIG = EID_LAYOUT_CONFIG;

export function getMockConfigByVariant(variant: ConfigVariant): LayoutConfig {
  return variant === 'eid' ? EID_LAYOUT_CONFIG : NORMAL_LAYOUT_CONFIG;
}
