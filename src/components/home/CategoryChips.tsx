import React, { useEffect, useState } from 'react';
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
            Boolean(
              item &&
                typeof item === 'object' &&
                'id' in item &&
                'label' in item,
            ),
        )
      : [];

    const defaultActive =
      validItems.find(item => item.isActiveDefault)?.id ??
      validItems[0]?.id ??
      '';

    const [activeChipId, setActiveChipId] = useState<string>(defaultActive);

    useEffect(() => {
      if (defaultActive) {
        setActiveChipId(defaultActive);
      }
    }, [defaultActive]);

    if (validItems.length === 0) {
      return null;
    }

    const handleChipPress = (item: CategoryChipItem) => {
      setActiveChipId(item.id);
      onSelectCategory(item);
    };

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
          renderItem={({ item }) => {
            const isActive = item.id === activeChipId;

            return (
              <Pressable
                testID={`category-chip-${item.id}`}
                onPress={() => handleChipPress(item)}
                accessibilityRole="button"
                accessibilityLabel={item.label}
                accessibilityState={{ selected: isActive }}
                style={({ pressed }) => [
                  styles.chip,
                  isActive ? theme.shadows.md : theme.shadows.sm,
                  {
                    minHeight: theme.dimensions.minTouchTarget,
                    paddingHorizontal: theme.spacing.md,
                    paddingVertical: theme.spacing.xs,
                    borderRadius: theme.borderRadius.pill,
                    backgroundColor: isActive
                      ? theme.colors.primary
                      : pressed
                        ? theme.colors.primaryLight
                        : theme.colors.surfaceSubtle,
                    borderColor: isActive
                      ? theme.colors.primary
                      : theme.colors.border,
                  },
                ]}>
                <View
                  style={[
                    styles.iconCircle,
                    {
                      backgroundColor: isActive
                        ? 'rgba(255, 255, 255, 0.22)'
                        : theme.colors.surface,
                      borderRadius: theme.borderRadius.pill,
                      marginRight: theme.spacing.xs,
                    },
                  ]}>
                  <Icon
                    name={item.icon || 'stethoscope'}
                    size={18}
                    color={
                      isActive ? theme.colors.textInverse : theme.colors.primary
                    }
                  />
                </View>

                <AppText
                  variant="subtitle"
                  color={isActive ? 'textInverse' : 'textPrimary'}
                  weight={isActive ? '700' : '600'}>
                  {item.label}
                </AppText>

                {item.badge ? (
                  <View
                    style={[
                      styles.badge,
                      {
                        backgroundColor: isActive
                          ? theme.colors.surface
                          : theme.colors.accent,
                        borderRadius: theme.borderRadius.pill,
                        marginLeft: theme.spacing.xs,
                        paddingHorizontal: 7,
                        paddingVertical: 2,
                      },
                    ]}>
                    <AppText
                      variant="caption"
                      color={isActive ? 'primary' : 'textInverse'}
                      weight="700">
                      {item.badge}
                    </AppText>
                  </View>
                ) : null}
              </Pressable>
            );
          }}
        />
      </SectionContainer>
    );
  },
);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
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
