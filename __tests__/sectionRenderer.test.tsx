import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { NORMAL_LAYOUT_CONFIG } from '../src/api/mock/config.mock';
import {
  SECTION_REGISTRY,
  SectionRenderer,
  SectionRendererCallbacks,
} from '../src/components/home/SectionRenderer';
import { ThemeProvider } from '../src/theme/ThemeProvider';
import { BaseSectionConfig } from '../src/types/config.types';

const noopCallbacks: SectionRendererCallbacks = {
  onBookDoctorPress: jest.fn(),
  onSearchPress: jest.fn(),
  onSelectCategory: jest.fn(),
  onQuickActionPress: jest.fn(),
  onSelectService: jest.fn(),
  onSelectDoctor: jest.fn(),
  onOfferPress: jest.fn(),
};

function renderSection(section: BaseSectionConfig) {
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(
      <ThemeProvider>
        <SectionRenderer section={section} {...noopCallbacks} />
      </ThemeProvider>,
    );
  });
  return renderer;
}

describe('SectionRenderer & SECTION_REGISTRY — Dynamic Section Rendering', () => {
  test('registers all 6 required section types in SECTION_REGISTRY', () => {
    expect(Object.keys(SECTION_REGISTRY).sort()).toEqual(
      [
        'hero_banner',
        'category_chips',
        'quick_actions',
        'service_grid',
        'doctor_carousel',
        'offer_strip',
      ].sort(),
    );
  });

  test.each([
    ['hero_banner', 'section-hero-banner'],
    ['category_chips', 'section-category-chips'],
    ['quick_actions', 'section-quick-actions'],
    ['offer_strip', 'section-offer-strip'],
    ['service_grid', 'section-service-grid'],
    ['doctor_carousel', 'section-doctor-carousel'],
  ])(
    'renders supported section type "%s" with testID "%s"',
    (sectionType, expectedTestId) => {
      const section = NORMAL_LAYOUT_CONFIG.sections.find(
        s => s.type === sectionType,
      );
      expect(section).toBeDefined();

      const tree = renderSection(section!);
      const foundNode = tree.root.findByProps({ testID: expectedTestId });
      expect(foundNode).toBeDefined();
    },
  );

  test('returns null when section.visible is explicitly false', () => {
    const hiddenSection: BaseSectionConfig = {
      ...NORMAL_LAYOUT_CONFIG.sections[0],
      visible: false,
    };

    const tree = renderSection(hiddenSection);
    expect(tree.toJSON()).toBeNull();
  });

  test('returns null and does not crash for unknown section types', () => {
    const unknownSection: BaseSectionConfig = {
      id: 'sec_unknown_99',
      type: 'experimental_metaverse_clinic',
      background: {
        kind: 'color',
        value: '#FFFFFF',
      },
      title: 'Experimental Section',
      items: [{ id: 'item_1' }],
    };

    const tree = renderSection(unknownSection);
    expect(tree.toJSON()).toBeNull();
  });

  test('does not crash and returns null when given an invalid or malformed section object', () => {
    const malformedSection = {
      id: '',
      type: 'hero_banner',
      background: { kind: 'invalid_kind', value: '' },
      items: null,
    } as unknown as BaseSectionConfig;

    const tree = renderSection(malformedSection);
    expect(tree.toJSON()).toBeNull();
  });
});
