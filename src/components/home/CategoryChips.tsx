import React from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useAppTheme } from '../../theme/ThemeProvider';
import {
  CategoryChipItem,
  CategoryChipsSection,
} from '../../types/config.types';
import { AppText } from '../common/AppText';
import { Icon } from '../common/Icon';
import { SectionContainer } from './SectionContainer';

export interface CategoryChipsProps {
  section: CategoryChipsSection;
  index?: number;
  onSelectCategory: (item: CategoryChipItem) => void;
}

export const CategoryChips: React.FC<CategoryChipsProps> = React.memo(
  ({ section, index = 0, onSelectCategory }) => {
    const theme = useAppTheme();

    const validItems = Array.isArray(section.items)
      ? section.items.filter(
          (item): item is CategoryChipItem =>
            Boolean(item && typeof item === 'object' && 'id' in item && 'label' in item),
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
        <FlatList
          testID="section-category-chips"
          data={validItems}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id}
          contentContainerStyle={{
            paddingHorizontal: theme.spacing.md,
            gap: theme.spacing.sm,
          }}
          renderItem={({ item }) => (
            <Pressable
              testID={`category-chip-${item.id}`}
              onPress={() => onSelectCategory(item)}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              style={({ pressed }) => [
                styles.chip,
                theme.shadows.sm,
                {
                  minHeight: theme.dimensions.minTouchTarget,
                  paddingHorizontal: theme.spacing.md,
                  paddingVertical: theme.spacing.xs,
                  borderRadius: theme.borderRadius.pill,
                  backgroundColor: pressed
                    ? theme.colors.primaryLight
                    : theme.colors.surfaceSubtle,
                  borderColor: theme.colors.border,
                },
              ]}>
              <View
                style={[
                  styles.iconCircle,
                  {
                    backgroundColor: theme.colors.surface,
                    borderRadius: theme.borderRadius.pill,
                    marginRight: theme.spacing.xs,
                  },
                ]}>
                <Icon
                  name={item.icon}
                  size={18}
                  color={theme.colors.primary}
                />
              </View>

              <AppText variant="subtitle" color="textPrimary">
                {item.label}
              </AppText>

              {item.badge ? (
                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor: theme.colors.accent,
                      borderRadius: theme.borderRadius.pill,
                      marginLeft: theme.spacing.xs,
                      paddingHorizontal: 6,
                      paddingVertical: 2,
                    },
                  ]}>
                  <AppText variant="caption" color="textInverse" weight="700">
                    {item.badge}
                  </AppText>
                </View>
              ) : null}
            </Pressable>
          )}
        />
      </SectionContainer>
    );
  },
);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  iconCircle: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
