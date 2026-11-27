import { apiClient } from '../api/client';
import { ENDPOINTS } from '../api/endpoints';
import { BUNDLED_FALLBACK_CONFIG } from '../config/appConfig';
import { STORAGE_KEYS } from '../config/environment';
import { LayoutConfig } from '../types/config.types';
import { validateLayoutConfig } from '../utils/configValidator';
import { storageService } from './storageService';

export type ConfigSource = 'remote' | 'cache' | 'fallback';

export interface ResolvedConfigPayload {
  config: LayoutConfig;
  source: ConfigSource;
  errorMessage?: string;
}

export const configService = {
  /**
   * 6-step resilient configuration loader:
   * 1. Fetch remote GET /config
   * 2. Validate LayoutConfig schema
   * 3. Save valid config in AsyncStorage
   * 4. Return valid config
   * 5. On fetch/validation failure, load last good config from AsyncStorage
   * 6. If no cache exists, return bundled fallback configuration (never blank)
   */
  async fetchAndResolveConfig(): Promise<ResolvedConfigPayload> {
    try {
      const response = await apiClient.get< unknown >(ENDPOINTS.CONFIG);
      const validation = validateLayoutConfig(response.data);

      if (!validation.isValid || !validation.config) {
        throw new Error(
          `Invalid remote LayoutConfig: ${validation.errors.join(', ')}`,
        );
      }

      await storageService.setItem(
        STORAGE_KEYS.CACHED_LAYOUT_CONFIG,
        validation.config,
      );

      return {
        config: validation.config,
        source: 'remote',
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Failed to fetch remote configuration';

      const cached = await storageService.getItem<unknown>(
        STORAGE_KEYS.CACHED_LAYOUT_CONFIG,
      );
      if (cached) {
        const cachedValidation = validateLayoutConfig(cached);
        if (cachedValidation.isValid && cachedValidation.config) {
          return {
            config: cachedValidation.config,
            source: 'cache',
            errorMessage,
          };
        }
      }

      return {
        config: BUNDLED_FALLBACK_CONFIG,
        source: 'fallback',
        errorMessage,
      };
    }
  },
};
