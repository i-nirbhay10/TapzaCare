import React from 'react';
import { Animated, Image, Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { resolveImageSource } from '../../assets/images';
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
  imageUrl?: string;
  primaryColor: string;
  secondaryColor: string;
}> = ({ artworkType, imageUrl, primaryColor, secondaryColor }) => {
  const isEid = artworkType === 'eid_crescent' || artworkType === 'diwali_lamp';

  return (
    <View style={styles.artworkCard}>
      <Image
        source={resolveImageSource(
          imageUrl,
          isEid ? 'hero_eid' : 'hero_normal',
        )}
        resizeMode="cover"
        style={styles.artworkBannerImg}
      />
      {isEid ? (
        <Svg width={86} height={86} viewBox="0 0 96 96">
          <Circle cx="48" cy="48" r="40" fill="#064E3B" opacity={0.22} />
          <Circle cx="48" cy="48" r="33" fill={primaryColor} />
          <Path
            d="M56 26A20 20 0 1 0 56 70A16 16 0 1 1 56 26Z"
            fill="#F59E0B"
          />
          <Path
            d="M64 38L66.2 43.2L71.5 45.5L66.2 47.8L64 53L61.8 47.8L56.5 45.5L61.8 43.2L64 38Z"
            fill="#FDE68A"
          />
        </Svg>
      ) : (
        <Svg width={86} height={86} viewBox="0 0 96 96">
          <Circle cx="48" cy="48" r="40" fill="#FFFFFF" opacity={0.85} />
          <Circle cx="48" cy="48" r="34" fill={secondaryColor} opacity={0.14} />
          <Path
            d="M48 18L71 28.5V47.5C71 63 60.8 75 48 79.5C35.2 75 25 63 25 47.5V28.5L48 18Z"
            fill={primaryColor}
          />
          <Path
            d="M48 35V59M36 47H60"
            stroke="#FFFFFF"
            strokeWidth={6}
            strokeLinecap="round"
          />
        </Svg>
      )}
    </View>
  );
};

export const HeroBanner: React.FC<HeroBannerProps> = React.memo(
  ({ section, index = 0, scrollY, onBookDoctorPress, onSearchPress }) => {
    const theme = useAppTheme();
    const { t } = useLocalization();
    const rawItem = Array.isArray(section.items)
      ? (section.items[0] as HeroBannerItem | undefined)
      : undefined;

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
          inputRange: [-60, 0, 220],
          outputRange: [-12, 0, 24],
          extrapolate: 'clamp',
        })
      : 0;

    const parallaxScale = scrollY
      ? scrollY.interpolate({
          inputRange: [-80, 0, 220],
          outputRange: [1.08, 1, 0.94],
          extrapolate: 'clamp',
        })
      : 1;

    const patientName = rawItem.patientName || 'Guest Patient';
    const headlineText =
      rawItem.headline || `${greetingText}, ${patientName}`;

    return (
      <SectionContainer
        sectionId={section.id}
        background={section.background}
        index={index}>
        <View
          testID="section-hero-banner"
          style={{ paddingHorizontal: theme.spacing.md }}>
          {/* Festival Greeting Ribbon with Bundled Banner Image */}
          {theme.festivalInfo ? (
            <View
              testID="festival-greeting-banner"
              style={[
                styles.festivalBanner,
                theme.shadows.sm,
                {
                  backgroundColor: theme.colors.primaryDark,
                  borderColor: theme.colors.borderStrong,
                  borderRadius: theme.borderRadius.lg,
                  paddingHorizontal: theme.spacing.md,
                  paddingVertical: theme.spacing.sm,
                  marginBottom: theme.spacing.md,
                },
              ]}>
              <Image
                source={resolveImageSource(
                  theme.festivalInfo.bannerImageUrl,
                  'hero_eid',
                )}
                resizeMode="cover"
                style={styles.festivalBgImage}
              />
              <Icon
                name="sparkles"
                size={20}
                color={theme.colors.accentLight}
              />
              <View style={{ flex: 1, marginLeft: theme.spacing.sm }}>
                <AppText
                  variant="label"
                  color={theme.colors.accentLight}
                  weight="700">
                  {theme.festivalInfo.name.toUpperCase()}
                </AppText>
                <AppText
                  variant="bodySmall"
                  color="textInverse"
                  style={{ marginTop: 1 }}>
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
                      borderColor: theme.colors.border,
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

              <AppText
                variant="label"
                color="primary"
                weight="700"
                style={{ marginBottom: 2 }}>
                {greetingText}, {patientName}
              </AppText>

              <AppText variant="display" color="textPrimary">
                {headlineText}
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
                {
                  transform: [
                    { translateY: parallaxTranslateY },
                    { scale: parallaxScale },
                  ],
                },
              ]}>
              <HeroArtwork
                artworkType={rawItem.artworkType}
                imageUrl={rawItem.imageUrl}
                primaryColor={theme.colors.primary}
                secondaryColor={theme.colors.secondary}
              />
            </Animated.View>
          </View>

          {/* Zepto-Inspired Quick Search Bar */}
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
            <View
              style={[
                styles.searchActionChip,
                {
                  backgroundColor: theme.colors.surfaceSubtle,
                  borderRadius: theme.borderRadius.pill,
                  paddingHorizontal: theme.spacing.xs,
                  paddingVertical: 3,
                },
              ]}>
              <AppText variant="caption" color="primary" weight="700">
                24×7
              </AppText>
            </View>
          </Pressable>

          {/* Main CTA + Trust Metric Row */}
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
                <AppText variant="caption" color="textPrimary" weight="700">
                  {rawItem.highlightMetric}
                </AppText>
                {rawItem.locationLabel ? (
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
                ) : null}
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
    borderWidth: 1,
    overflow: 'hidden',
  },
  festivalBgImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    opacity: 0.28,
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
    borderWidth: 1,
  },
  artworkWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  artworkCard: {
    width: 98,
    height: 98,
    borderRadius: 22,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  artworkBannerImg: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  searchActionChip: {
    marginLeft: 6,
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
