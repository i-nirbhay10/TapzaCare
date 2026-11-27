import React, { useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { resolveImageSource } from '../../assets/images';
import { getServiceGridColumns } from '../../constants/dimensions';
import { useAppTheme } from '../../theme/ThemeProvider';
import {
  ServiceGridItem,
  ServiceGridSection,
} from '../../types/config.types';
import { formatInr } from '../../utils/formatters';
import { AppText } from '../common/AppText';
import { Icon } from '../common/Icon';
import { SectionContainer } from './SectionContainer';

export interface ServiceGridProps {
  section: ServiceGridSection;
  index?: number;
  onSelectService: (item: ServiceGridItem) => void;
}

const ServiceCardMedia: React.FC<{
  item: ServiceGridItem;
  isThreeCol: boolean;
}> = ({ item, isThreeCol }) => {
  const theme = useAppTheme();
  const [imgFailed, setImgFailed] = useState(false);
  const mediaHeight = isThreeCol ? 72 : 90;

  return (
    <View
      style={[
        styles.mediaContainer,
        {
          height: mediaHeight,
          backgroundColor: theme.colors.surfaceSubtle,
          borderRadius: theme.borderRadius.md,
        },
      ]}>
      {!imgFailed ? (
        <Image
          source={resolveImageSource(item.imageUrl, 'service_consultation')}
          onError={() => setImgFailed(true)}
          resizeMode="cover"
          style={[
            styles.mediaImage,
            { borderRadius: theme.borderRadius.md },
          ]}
        />
      ) : null}

      {/* Floating Vector Icon Pill */}
      <View
        style={[
          styles.iconOverlayBadge,
          theme.shadows.sm,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.sm,
          },
        ]}>
        <Icon
          name={item.icon || 'stethoscope'}
          size={isThreeCol ? 16 : 20}
          color={theme.colors.primary}
        />
      </View>

      {/* Promotional Badge Overlay */}
      {item.promoBadge ? (
        <View
          style={[
            styles.promoBadge,
            {
              backgroundColor: theme.colors.accent,
              borderRadius: theme.borderRadius.xs,
              paddingHorizontal: 6,
              paddingVertical: 2,
            },
          ]}>
          <AppText
            variant="caption"
            color="textInverse"
            weight="700"
            numberOfLines={1}>
            {item.promoBadge}
          </AppText>
        </View>
      ) : null}
    </View>
  );
};

export const ServiceGrid: React.FC<ServiceGridProps> = React.memo(
  ({ section, index = 0, onSelectService }) => {
    const theme = useAppTheme();
    const { width } = useWindowDimensions();

    // Respect explicit 2-column or 3-column layout from remote config, or fall back to responsive screen width
    const columns: 2 | 3 =
      section.columns === 2 || section.columns === 3
        ? section.columns
        : getServiceGridColumns(width);

    const isThreeCol = columns === 3;
    const cardWidthPercent = isThreeCol ? '31.6%' : '48.2%';

    const validItems = Array.isArray(section.items)
      ? section.items.filter(
          (item): item is ServiceGridItem =>
            Boolean(
              item &&
                typeof item === 'object' &&
                'id' in item &&
                'name' in item &&
                typeof (item as ServiceGridItem).priceInr === 'number',
            ),
        )
      : [];

    if (validItems.length === 0) {
      return null;
    }

    return (
      <SectionContainer
        sectionId={section.id}
        title={section.title}
        subtitle={section.subtitle}
        background={section.background}
        index={index}>
        <View
          testID="section-service-grid"
          style={[
            styles.grid,
            {
              paddingHorizontal: theme.spacing.md,
              rowGap: theme.spacing.sm,
            },
          ]}>
          {validItems.map(item => (
            <Pressable
              key={item.id}
              testID={`service-card-${item.id}`}
              onPress={() => onSelectService(item)}
              accessibilityRole="button"
              accessibilityLabel={`${item.name}, ${formatInr(item.priceInr)}`}
              style={({ pressed }) => [
                styles.card,
                theme.shadows.sm,
                {
                  width: cardWidthPercent,
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.borderRadius.lg,
                  borderColor: pressed
                    ? theme.colors.primary
                    : theme.colors.border,
                  padding: isThreeCol ? theme.spacing.xs : theme.spacing.sm,
                  opacity: pressed ? 0.92 : 1,
                },
              ]}>
              <ServiceCardMedia item={item} isThreeCol={isThreeCol} />

              <AppText
                variant={isThreeCol ? 'bodySmall' : 'subtitle'}
                weight="700"
                style={{
                  marginTop: theme.spacing.xs,
                  minHeight: isThreeCol ? 38 : 42,
                }}
                numberOfLines={2}>
                {item.name}
              </AppText>

              {item.durationLabel ? (
                <AppText
                  variant="caption"
                  color="textSecondary"
                  numberOfLines={1}
                  style={{ marginTop: 2 }}>
                  {item.durationLabel}
                </AppText>
              ) : null}

              <View
                style={[
                  styles.priceRow,
                  {
                    marginTop: theme.spacing.xs,
                    paddingTop: theme.spacing.xs,
                    borderTopColor: theme.colors.border,
                  },
                ]}>
                <View style={{ flex: 1 }}>
                  <AppText
                    variant={isThreeCol ? 'subtitle' : 'h3'}
                    color="primary"
                    weight="700">
                    {formatInr(item.priceInr)}
                  </AppText>
                  {item.originalPriceInr ? (
                    <AppText
                      variant="caption"
                      color="textMuted"
                      style={styles.strikethrough}>
                      {formatInr(item.originalPriceInr)}
                    </AppText>
                  ) : null}
                </View>

                <View
                  style={[
                    styles.arrowCircle,
                    {
                      width: isThreeCol ? 24 : 28,
                      height: isThreeCol ? 24 : 28,
                      backgroundColor: theme.colors.primary,
                      borderRadius: theme.borderRadius.pill,
                    },
                  ]}>
                  <Icon
                    name="chevron-right"
                    size={isThreeCol ? 13 : 15}
                    color={theme.colors.textInverse}
                  />
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </SectionContainer>
    );
  },
);

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    borderWidth: 1,
    justifyContent: 'space-between',
  },
  mediaContainer: {
    width: '100%',
    overflow: 'hidden',
    justifyContent: 'space-between',
    padding: 6,
  },
  mediaImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  iconOverlayBadge: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  promoBadge: {
    alignSelf: 'flex-end',
    maxWidth: '90%',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
  },
  strikethrough: {
    textDecorationLine: 'line-through',
  },
  arrowCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
