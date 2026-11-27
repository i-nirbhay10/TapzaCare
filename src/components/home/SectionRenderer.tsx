import React from 'react';
import { Animated } from 'react-native';
import {
  BaseSectionConfig,
  CategoryChipItem,
  CategoryChipsSection,
  DoctorCarouselSection,
  HeroBannerSection,
  OfferStripItem,
  OfferStripSection,
  QuickActionsSection,
  QuickActionTarget,
  ServiceGridItem,
  ServiceGridSection,
  SupportedSectionType,
} from '../../types/config.types';
import {
  isSupportedSectionType,
  validateSectionConfig,
} from '../../utils/configValidator';
import { CategoryChips } from './CategoryChips';
import { DoctorCarousel } from './DoctorCarousel';
import { HeroBanner } from './HeroBanner';
import { OfferStrip } from './OfferStrip';
import { QuickActions } from './QuickActions';
import { ServiceGrid } from './ServiceGrid';

export interface SectionRendererCallbacks {
  onBookDoctorPress: () => void;
  onSearchPress: () => void;
  onSelectCategory: (category: CategoryChipItem) => void;
  onQuickActionPress: (target: QuickActionTarget) => void;
  onSelectService: (service: ServiceGridItem) => void;
  onSelectDoctor: (doctorId: string) => void;
  onOfferPress: (offer: OfferStripItem) => void;
}

export interface SectionRendererProps extends SectionRendererCallbacks {
  section: BaseSectionConfig;
  index?: number;
  scrollY?: Animated.Value;
}

type RegistryRenderer = (props: SectionRendererProps) => React.ReactElement | null;

/**
 * Strongly-typed Section Registry mapping each supported remote section type
 * to its corresponding reusable presentation component.
 */
export const SECTION_REGISTRY: Record<SupportedSectionType, RegistryRenderer> = {
  hero_banner: ({
    section,
    index,
    scrollY,
    onBookDoctorPress,
    onSearchPress,
  }) => (
    <HeroBanner
      section={section as HeroBannerSection}
      index={index}
      scrollY={scrollY}
      onBookDoctorPress={onBookDoctorPress}
      onSearchPress={onSearchPress}
    />
  ),

  category_chips: ({ section, index, onSelectCategory }) => (
    <CategoryChips
      section={section as CategoryChipsSection}
      index={index}
      onSelectCategory={onSelectCategory}
    />
  ),

  quick_actions: ({ section, index, onQuickActionPress }) => (
    <QuickActions
      section={section as QuickActionsSection}
      index={index}
      onActionPress={onQuickActionPress}
    />
  ),

  service_grid: ({ section, index, onSelectService }) => (
    <ServiceGrid
      section={section as ServiceGridSection}
      index={index}
      onSelectService={onSelectService}
    />
  ),

  doctor_carousel: ({
    section,
    index,
    onSelectDoctor,
    onBookDoctorPress,
  }) => (
    <DoctorCarousel
      section={section as DoctorCarouselSection}
      index={index}
      onSelectDoctor={onSelectDoctor}
      onViewAllPress={onBookDoctorPress}
    />
  ),

  offer_strip: ({ section, index, onOfferPress }) => (
    <OfferStrip
      section={section as OfferStripSection}
      index={index}
      onOfferPress={onOfferPress}
    />
  ),
};

/**
 * Config-driven dynamic section dispatcher using SECTION_REGISTRY.
 * - Respects optional `section.visible === false`
 * - Validates section structure before rendering
 * - Safely returns `null` for unknown or malformed section types without crashing
 */
export const SectionRenderer: React.FC<SectionRendererProps> = props => {
  const { section } = props;

  if (!validateSectionConfig(section)) {
    return null;
  }

  if (section.visible === false) {
    return null;
  }

  if (!isSupportedSectionType(section.type)) {
    return null;
  }

  const renderComponent = SECTION_REGISTRY[section.type];
  return renderComponent(props);
};
