import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useAppTheme } from '../../theme/ThemeProvider';
import {
  QuickActionItem,
  QuickActionsSection,
  QuickActionTarget,
} from '../../types/config.types';
import { AppText } from '../common/AppText';
import { Icon } from '../common/Icon';
import { SectionContainer } from './SectionContainer';

export interface QuickActionsProps {
  section: QuickActionsSection;
  index?: number;
  onActionPress: (target: QuickActionTarget) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = React.memo(
  ({ section, index = 0, onActionPress }) => {
    const theme = useAppTheme();

    const validItems = Array.isArray(section.items)
      ? section.items.filter(
          (item): item is QuickActionItem =>
            Boolean(
              item &&
                typeof item === 'object' &&
                'id' in item &&
                'title' in item &&
                'target' in item,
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
          testID="section-quick-actions"
          style={[
            styles.grid,
            {
              paddingHorizontal: theme.spacing.md,
              rowGap: theme.spacing.xs,
            },
          ]}>
          {validItems.map(item => {
            const iconColor = item.accentColor || theme.colors.primary;
            return (
              <Pressable
                key={item.id}
                testID={`quick-action-${item.target}`}
                onPress={() => onActionPress(item.target)}
                accessibilityRole="button"
                accessibilityLabel={`${item.title}. ${item.subtitle ?? ''}`}
                style={({ pressed }) => [
                  styles.card,
                  theme.shadows.sm,
                  {
                    backgroundColor: theme.colors.surface,
                    borderRadius: theme.borderRadius.md,
                    borderColor: pressed
                      ? theme.colors.primary
                      : theme.colors.border,
                    padding: theme.spacing.sm,
                    minHeight: 74,
                    opacity: pressed ? 0.92 : 1,
                  },
                ]}>
                <View style={styles.topRow}>
                  <View
                    style={[
                      styles.iconBox,
                      {
                        backgroundColor: theme.colors.surfaceSubtle,
                        borderRadius: theme.borderRadius.sm,
                        borderColor: theme.colors.border,
                      },
                    ]}>
                    <Icon
                      name={item.icon || 'stethoscope'}
                      size={16}
                      color={iconColor}
                    />
                  </View>

                  {item.badgeText ? (
                    <View
                      style={[
                        styles.badgePill,
                        {
                          backgroundColor: theme.colors.primaryLight,
                          borderRadius: theme.borderRadius.pill,
                          paddingHorizontal: 6,
                          paddingVertical: 1,
                        },
                      ]}>
                      <AppText variant="caption" color="primary" weight="600">
                        {item.badgeText}
                      </AppText>
                    </View>
                  ) : (
                    <Icon
                      name="chevron-right"
                      size={14}
                      color={theme.colors.textMuted}
                    />
                  )}
                </View>

                <View style={{ marginTop: theme.spacing.xs }}>
                  <AppText variant="subtitle" weight="600" numberOfLines={1}>
                    {item.title}
                  </AppText>
                  {item.subtitle ? (
                    <AppText
                      variant="caption"
                      color="textSecondary"
                      style={{ marginTop: 1 }}
                      numberOfLines={1}>
                      {item.subtitle}
                    </AppText>
                  ) : null}
                </View>
              </Pressable>
            );
          })}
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
    width: '48.6%',
    borderWidth: 1,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBox: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  badgePill: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
