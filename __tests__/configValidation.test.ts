import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  EID_LAYOUT_CONFIG,
  NORMAL_LAYOUT_CONFIG,
} from '../src/api/mock/config.mock';
import { mockServer } from '../src/api/mock/mockServer';
import { BUNDLED_FALLBACK_CONFIG } from '../src/config/appConfig';
import { configService } from '../src/services/configService';
import {
  parseCssLinearGradient,
  validateLayoutConfig,
} from '../src/utils/configValidator';

describe('Config Validation & Resilient Caching Pipeline', () => {
  beforeEach(async () => {
    mockServer.resetStateForTests();
    await AsyncStorage.clear();
  });

  test('validates both Normal Day and Eid Festival LayoutConfigs as valid', () => {
    const normalResult = validateLayoutConfig(NORMAL_LAYOUT_CONFIG);
    expect(normalResult.isValid).toBe(true);
    expect(normalResult.errors).toHaveLength(0);
    expect(normalResult.config?.version).toBe(104);

    const eidResult = validateLayoutConfig(EID_LAYOUT_CONFIG);
    expect(eidResult.isValid).toBe(true);
    expect(eidResult.errors).toHaveLength(0);
    expect(eidResult.config?.theme.festival?.name).toBe('Eid Mubarak');
    expect(eidResult.config?.theme.primary).toBe('#065F46');
  });

  test('rejects configurations missing required properties (version, theme, tabs, sections)', () => {
    expect(validateLayoutConfig(null).isValid).toBe(false);

    const missingTheme = {
      ...NORMAL_LAYOUT_CONFIG,
      theme: { primary: '#0F766E' }, // missing secondary, background, surface, etc.
    };
    const themeResult = validateLayoutConfig(missingTheme);
    expect(themeResult.isValid).toBe(false);
    expect(themeResult.errors).toContain(
      'LayoutConfig.theme is missing required color tokens',
    );

    const emptyTabs = {
      ...NORMAL_LAYOUT_CONFIG,
      tabs: [],
    };
    expect(validateLayoutConfig(emptyTabs).isValid).toBe(false);

    const invalidSection = {
      ...NORMAL_LAYOUT_CONFIG,
      sections: [{ id: 'sec_bad', type: 'hero_banner' }],
    };
    expect(validateLayoutConfig(invalidSection).isValid).toBe(false);
  });

  test('allows unknown section types in LayoutConfig schema so the app can ignore them gracefully', () => {
    const configWithUnknownSection = {
      ...NORMAL_LAYOUT_CONFIG,
      sections: [
        ...NORMAL_LAYOUT_CONFIG.sections,
        {
          id: 'sec_future_widget',
          type: 'ai_symptom_checker_v2',
          background: { kind: 'color', value: '#FFFFFF' },
          items: [{ id: 'x1' }],
        },
      ],
    };

    const validation = validateLayoutConfig(configWithUnknownSection);
    expect(validation.isValid).toBe(true);
    expect(validation.config?.sections).toHaveLength(
      NORMAL_LAYOUT_CONFIG.sections.length + 1,
    );
  });

  test('parses CSS linear-gradient strings into LinearGradient colors and coordinates', () => {
    const parsed = parseCssLinearGradient(
      'linear-gradient(135deg, #E6FFFA 0%, #CCFBF1 100%)',
    );
    expect(parsed.colors).toEqual(['#E6FFFA', '#CCFBF1']);
    expect(parsed.start).toBeDefined();
    expect(parsed.end).toBeDefined();
  });

  test('caches last valid remote config and falls back to cache or bundled config on network failure', async () => {
    // 1. When network fails and cache is empty -> returns bundled fallback (never blank)
    mockServer.setNetworkMode('failure');
    const fallbackResolved = await configService.fetchAndResolveConfig();
    expect(fallbackResolved.source).toBe('fallback');
    expect(fallbackResolved.config.version).toBe(
      BUNDLED_FALLBACK_CONFIG.version,
    );

    // 2. When network succeeds with Eid config -> caches Eid config
    mockServer.setNetworkMode('normal');
    mockServer.setConfigVariant('eid');
    const remoteResolved = await configService.fetchAndResolveConfig();
    expect(remoteResolved.source).toBe('remote');
    expect(remoteResolved.config.version).toBe(EID_LAYOUT_CONFIG.version);

    // 3. When network fails subsequently -> loads cached Eid config from AsyncStorage
    mockServer.setNetworkMode('failure');
    const cachedResolved = await configService.fetchAndResolveConfig();
    expect(cachedResolved.source).toBe('cache');
    expect(cachedResolved.config.version).toBe(EID_LAYOUT_CONFIG.version);
    expect(cachedResolved.config.theme.festival?.name).toBe('Eid Mubarak');
  });
});
