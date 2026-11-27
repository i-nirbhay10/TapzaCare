import React from 'react';
import {
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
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

export const ServiceGrid: React.FC<ServiceGridProps> = React.memo(
  ({ section, index = 0, onSelectService }) => {
    const theme = useAppTheme();
    const { width } = useWindowDimensions();
    const columns = getServiceGridColumns(width);
    const cardWidthPercent = columns === 3 ? '31.5%' : '48%';

    const validItems = Array.isArray(section.items)
      ? section.items.filter(
          (item): item is ServiceGridItem =>
            Boolean(
              item &&
                typeof item === 'object' &&
                'id' in item &&
                'name' in item &&
                'priceInr' in item,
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
                  padding: theme.spacing.md,
                  opacity: pressed ? 0.92 : 1,
                },
              ]}>
              <View style={styles.topRow}>
                <View
                  style={[
                    styles.iconWrap,
                    {
                      backgroundColor: theme.colors.surfaceSubtle,
                      borderRadius: theme.borderRadius.md,
                    },
                  ]}>
                  <Icon
                    name={item.icon}
                    size={22}
                    color={theme.colors.primary}
                  />
                </View>

                {item.promoBadge ? (
                  <View
                    style={[
                      styles.promoBadge,
                      {
                        backgroundColor: theme.colors.accentLight,
                        borderRadius: theme.borderRadius.xs,
                        paddingHorizontal: 6,
                        paddingVertical: 2,
                      },
                    ]}>
                    <AppText variant="caption" color="accent" weight="700">
                      {item.promoBadge}
                    </AppText>
                  </View>
                ) : null}
              </View>

              <AppText
                variant="subtitle"
                style={{ marginTop: theme.spacing.sm, minHeight: 42 }}
                numberOfLines={2}>
                {item.name}
              </AppText>

              {item.durationLabel ? (
                <AppText
                  variant="caption"
                  color="textSecondary"
                  style={{ marginTop: 2 }}>
                  {item.durationLabel}
                </AppText>
              ) : null}

              <View
                style={[
                  styles.priceRow,
                  {
                    marginTop: theme.spacing.sm,
                    paddingTop: theme.spacing.xs,
                    borderTopColor: theme.colors.border,
                  },
                ]}>
                <View>
                  <AppText variant="h3" color="primary">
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
                      backgroundColor: theme.colors.primary,
                      borderRadius: theme.borderRadius.pill,
                    },
                  ]}>
                  <Icon
                    name="chevron-right"
                    size={16}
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  iconWrap: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoBadge: {
    maxWidth: '62%',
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
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
