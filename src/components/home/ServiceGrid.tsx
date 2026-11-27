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
  const mediaHeight = isThreeCol ? 52 : 64;

  return (
    <View
      style={[
        styles.mediaContainer,
        {
          height: mediaHeight,
          backgroundColor: theme.colors.surfaceSubtle,
          borderRadius: theme.borderRadius.sm,
        },
      ]}>
      {!imgFailed ? (
        <Image
          source={resolveImageSource(item.imageUrl, 'service_consultation')}
          onError={() => setImgFailed(true)}
          resizeMode="cover"
          style={[
            styles.mediaImage,
            { borderRadius: theme.borderRadius.sm },
          ]}
        />
      ) : null}

      {/* Compact Vector Icon Pill */}
      <View
        style={[
          styles.iconOverlayBadge,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.xs,
          },
        ]}>
        <Icon
          name={item.icon || 'stethoscope'}
          size={isThreeCol ? 13 : 15}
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
              paddingHorizontal: 5,
              paddingVertical: 1,
            },
          ]}>
          <AppText
            variant="caption"
            color="textInverse"
            weight="600"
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

    const columns: 2 | 3 =
      section.columns === 2 || section.columns === 3
        ? section.columns
        : getServiceGridColumns(width);

    const isThreeCol = columns === 3;
    const cardWidthPercent = isThreeCol ? '31.8%' : '48.6%';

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
              rowGap: theme.spacing.xs,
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
                  borderRadius: theme.borderRadius.md,
                  borderColor: pressed
                    ? theme.colors.primary
                    : theme.colors.border,
                  padding: isThreeCol ? 6 : theme.spacing.sm,
                  opacity: pressed ? 0.92 : 1,
                },
              ]}>
              <ServiceCardMedia item={item} isThreeCol={isThreeCol} />

              <AppText
                variant={isThreeCol ? 'caption' : 'bodySmall'}
                weight="600"
                style={{
                  marginTop: 5,
                  minHeight: isThreeCol ? 28 : 32,
                }}
                numberOfLines={2}>
                {item.name}
              </AppText>

              {item.durationLabel ? (
                <AppText
                  variant="caption"
                  color="textSecondary"
                  numberOfLines={1}
                  style={{ marginTop: 1 }}>
                  {item.durationLabel}
                </AppText>
              ) : null}

              <View
                style={[
                  styles.priceRow,
                  {
                    marginTop: 5,
                    paddingTop: 5,
                    borderTopColor: theme.colors.border,
                  },
                ]}>
                <View style={{ flex: 1 }}>
                  <AppText
                    variant={isThreeCol ? 'bodySmall' : 'subtitle'}
                    color="primary"
                    weight="600">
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
                      width: isThreeCol ? 20 : 22,
                      height: isThreeCol ? 20 : 22,
                      backgroundColor: theme.colors.primary,
                      borderRadius: theme.borderRadius.pill,
                    },
                  ]}>
                  <Icon
                    name="chevron-right"
                    size={12}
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
    padding: 4,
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
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  promoBadge: {
    alignSelf: 'flex-end',
    maxWidth: '92%',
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
