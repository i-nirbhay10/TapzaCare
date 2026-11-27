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
} from '../../types/config.types';
import { validateSectionConfig } from '../../utils/configValidator';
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

/**
 * Config-driven dynamic section dispatcher.
 * Safely validates the section structure and switches on `section.type`.
 * Unknown or malformed section types safely return `null` without crashing.
 */
export const SectionRenderer: React.FC<SectionRendererProps> = ({
  section,
  index = 0,
  scrollY,
  onBookDoctorPress,
  onSearchPress,
  onSelectCategory,
  onQuickActionPress,
  onSelectService,
  onSelectDoctor,
  onOfferPress,
}) => {
  if (!validateSectionConfig(section)) {
    return null;
  }

  switch (section.type) {
    case 'hero_banner':
      return (
        <HeroBanner
          section={section as HeroBannerSection}
          index={index}
          scrollY={scrollY}
          onBookDoctorPress={onBookDoctorPress}
          onSearchPress={onSearchPress}
        />
      );

    case 'category_chips':
      return (
        <CategoryChips
          section={section as CategoryChipsSection}
          index={index}
          onSelectCategory={onSelectCategory}
        />
      );

    case 'quick_actions':
      return (
        <QuickActions
          section={section as QuickActionsSection}
          index={index}
          onActionPress={onQuickActionPress}
        />
      );

    case 'service_grid':
      return (
        <ServiceGrid
          section={section as ServiceGridSection}
          index={index}
          onSelectService={onSelectService}
        />
      );

    case 'doctor_carousel':
      return (
        <DoctorCarousel
          section={section as DoctorCarouselSection}
          index={index}
          onSelectDoctor={onSelectDoctor}
          onViewAllPress={onBookDoctorPress}
        />
      );

    case 'offer_strip':
      return (
        <OfferStrip
          section={section as OfferStripSection}
          index={index}
          onOfferPress={onOfferPress}
        />
      );

    default:
      // Safely ignore unknown remote section types without crashing
      return null;
  }
};
