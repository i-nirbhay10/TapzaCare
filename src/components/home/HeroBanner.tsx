import React from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { HeroBannerItem, HeroBannerSection } from '../../types/config.types';
import { getTimeOfDayPeriod } from '../../utils/dateUtils';
import { AppButton } from '../common/AppButton';
import { AppText } from '../common/AppText';
import { Icon } from '../common/Icon';
import { SectionContainer } from './SectionContainer';

export interface HeroBannerProps {
  section: HeroBannerSection;
  index?: number;
  scrollY?: Animated.Value;
  onBookDoctorPress: () => void;
  onSearchPress: () => void;
}

const HeroArtwork: React.FC<{
  artworkType?: HeroBannerItem['artworkType'];
  primaryColor: string;
  accentColor: string;
}> = ({ artworkType, primaryColor, accentColor }) => {
  if (artworkType === 'diwali_lamp') {
    return (
      <Svg width={86} height={86} viewBox="0 0 88 88">
        <Circle cx="44" cy="44" r="40" fill="#FEF3C7" opacity={0.95} />
        <Circle cx="44" cy="44" r="31" fill="#FDE68A" />
        {/* Diya Flame */}
        <Path
          d="M44 17C44 17 53 28 53 35C53 40 49 44 44 44C39 44 35 40 35 35C35 28 44 17 44 17Z"
          fill={accentColor}
        />
        <Path
          d="M44 24C44 24 49 31 49 35.5C49 38.5 46.8 41 44 41C41.2 41 39 38.5 39 35.5C39 31 44 24 44 24Z"
          fill="#F59E0B"
        />
        {/* Diya Bowl */}
        <Path
          d="M22 47H66C64 60 55 68 44 68C33 68 24 60 22 47Z"
          fill={primaryColor}
        />
        <Path
          d="M26 51H62"
          stroke="#FDE68A"
          strokeWidth={2.5}
          strokeLinecap="round"
        />
      </Svg>
    );
  }

  return (
    <Svg width={86} height={86} viewBox="0 0 88 88">
      <Circle cx="44" cy="44" r="40" fill="#FFFFFF" opacity={0.85} />
      <Path
        d="M44 16L66 26V44C66 58.5 56.5 70 44 74C31.5 70 22 58.5 22 44V26L44 16Z"
        fill={primaryColor}
      />
      <Path
        d="M44 33V55M33 44H55"
        stroke="#FFFFFF"
        strokeWidth={5.5}
        strokeLinecap="round"
      />
    </Svg>
  );
};

export const HeroBanner: React.FC<HeroBannerProps> = React.memo(
  ({ section, index = 0, scrollY, onBookDoctorPress, onSearchPress }) => {
    const theme = useAppTheme();
    const { t } = useLocalization();
    const rawItem = section.items[0] as HeroBannerItem | undefined;

    if (!rawItem || typeof rawItem !== 'object') {
      return null;
    }

    const period = getTimeOfDayPeriod();
    const greetingText =
      period === 'morning'
        ? t.greetingMorning
        : period === 'afternoon'
          ? t.greetingAfternoon
          : t.greetingEvening;

    const parallaxTranslateY = scrollY
      ? scrollY.interpolate({
          inputRange: [-60, 0, 180],
          outputRange: [-10, 0, 18],
          extrapolate: 'clamp',
        })
      : 0;

    return (
      <SectionContainer
        sectionId={section.id}
        background={section.background}
        index={index}>
        <View
          testID="section-hero-banner"
          style={{ paddingHorizontal: theme.spacing.md }}>
          {/* Optional Festival Greeting Ribbon */}
          {theme.festivalInfo ? (
            <View
              testID="festival-greeting-banner"
              style={[
                styles.festivalBanner,
                {
                  backgroundColor: theme.colors.primaryDark,
                  borderRadius: theme.borderRadius.md,
                  paddingHorizontal: theme.spacing.md,
                  paddingVertical: theme.spacing.sm,
                  marginBottom: theme.spacing.md,
                },
              ]}>
              <Icon
                name="sparkles"
                size={18}
                color={theme.colors.accentLight}
              />
              <View style={{ flex: 1, marginLeft: theme.spacing.xs }}>
                <AppText
                  variant="label"
                  color={theme.colors.accentLight}
                  weight="700">
                  {theme.festivalInfo.name}
                </AppText>
                <AppText variant="bodySmall" color="textInverse">
                  {theme.festivalInfo.greeting}
                </AppText>
              </View>
            </View>
          ) : null}

          <View style={styles.topRow}>
            <View style={styles.copyCol}>
              {rawItem.badgeText ? (
                <View
                  style={[
                    styles.badgePill,
                    {
                      backgroundColor: theme.colors.surface,
                      borderRadius: theme.borderRadius.pill,
                      paddingHorizontal: theme.spacing.sm,
                      paddingVertical: 4,
                      marginBottom: theme.spacing.xs,
                    },
                  ]}>
                  <Icon
                    name={theme.isFestival ? 'sparkles' : 'shield'}
                    size={14}
                    color={theme.colors.primary}
                  />
                  <AppText
                    variant="caption"
                    color="primary"
                    weight="700"
                    style={{ marginLeft: 4 }}>
                    {rawItem.badgeText}
                  </AppText>
                </View>
              ) : null}

              <AppText variant="display" color="textPrimary">
                {greetingText}, {rawItem.patientName}
              </AppText>

              <AppText
                variant="body"
                color="textSecondary"
                style={{ marginTop: theme.spacing.xs }}>
                {rawItem.subtitle}
              </AppText>
            </View>

            <Animated.View
              style={[
                styles.artworkWrap,
                { transform: [{ translateY: parallaxTranslateY }] },
              ]}>
              <HeroArtwork
                artworkType={rawItem.artworkType}
                primaryColor={theme.colors.primary}
                accentColor={theme.colors.accent}
              />
            </Animated.View>
          </View>

          {/* Search / Quick Discovery Bar */}
          <Pressable
            onPress={onSearchPress}
            accessibilityRole="search"
            accessibilityLabel={t.home.searchPlaceholder}
            style={[
              styles.searchBar,
              theme.shadows.sm,
              {
                backgroundColor: theme.colors.surface,
                borderRadius: theme.borderRadius.md,
                borderColor: theme.colors.border,
                paddingHorizontal: theme.spacing.md,
                minHeight: theme.dimensions.minTouchTarget,
                marginTop: theme.spacing.md,
              },
            ]}>
            <Icon name="search" size={20} color={theme.colors.primary} />
            <AppText
              variant="body"
              color="textSecondary"
              style={{ marginLeft: theme.spacing.sm, flex: 1 }}
              numberOfLines={1}>
              {t.home.searchPlaceholder}
            </AppText>
          </Pressable>

          {/* Main CTA + Location Row */}
          <View
            style={[
              styles.ctaRow,
              { marginTop: theme.spacing.md, gap: theme.spacing.sm },
            ]}>
            <AppButton
              label={rawItem.ctaLabel || t.bookDoctor}
              onPress={onBookDoctorPress}
              variant="primary"
              leftIcon="stethoscope"
              rightIcon="chevron-right"
              testID="hero-book-doctor-cta"
            />

            {rawItem.highlightMetric ? (
              <View style={styles.metricBlock}>
                <AppText variant="caption" color="textSecondary" weight="600">
                  {rawItem.highlightMetric}
                </AppText>
                <View style={styles.locationRow}>
                  <Icon
                    name="location"
                    size={13}
                    color={theme.colors.primary}
                  />
                  <AppText
                    variant="caption"
                    color="primary"
                    weight="600"
                    numberOfLines={1}
                    style={{ marginLeft: 3, flex: 1 }}>
                    {rawItem.locationLabel}
                  </AppText>
                </View>
              </View>
            ) : null}
          </View>
        </View>
      </SectionContainer>
    );
  },
);

const styles = StyleSheet.create({
  festivalBanner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  copyCol: {
    flex: 1,
    paddingRight: 12,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  artworkWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  metricBlock: {
    flex: 1,
    minWidth: 160,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
});
