import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useAppTheme } from '../../theme/ThemeProvider';
import {
  OfferStripItem,
  OfferStripSection,
} from '../../types/config.types';
import { AppText } from '../common/AppText';
import { Icon } from '../common/Icon';
import { SectionContainer } from './SectionContainer';

export interface OfferStripProps {
  section: OfferStripSection;
  index?: number;
  onOfferPress: (item: OfferStripItem) => void;
}

export const OfferStrip: React.FC<OfferStripProps> = React.memo(
  ({ section, index = 0, onOfferPress }) => {
    const theme = useAppTheme();
    const rawItem = Array.isArray(section.items)
      ? (section.items[0] as OfferStripItem | undefined)
      : undefined;

    if (!rawItem || typeof rawItem !== 'object' || !('title' in rawItem)) {
      return null;
    }

    return (
      <SectionContainer
        sectionId={section.id}
        background={section.background}
        index={index}>
        <Pressable
          testID="section-offer-strip"
          onPress={() => onOfferPress(rawItem)}
          accessibilityRole="button"
          accessibilityLabel={`${rawItem.title}. ${rawItem.subtitle ?? ''}`}
          style={({ pressed }) => [
            styles.stripContainer,
            {
              paddingHorizontal: theme.spacing.md,
              opacity: pressed ? 0.92 : 1,
            },
          ]}>
          <View
            style={[
              styles.iconBadge,
              {
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                borderRadius: theme.borderRadius.md,
                marginRight: theme.spacing.sm,
              },
            ]}>
            <Icon
              name={rawItem.icon || 'shield'}
              size={24}
              color={theme.colors.textInverse}
            />
          </View>

          <View style={styles.textCol}>
            <AppText variant="subtitle" color="textInverse" weight="700">
              {rawItem.title}
            </AppText>
            {rawItem.subtitle ? (
              <AppText
                variant="bodySmall"
                color="rgba(255, 255, 255, 0.9)"
                style={{ marginTop: 2 }}>
                {rawItem.subtitle}
              </AppText>
            ) : null}
            {rawItem.code ? (
              <View
                style={[
                  styles.codePill,
                  {
                    backgroundColor: 'rgba(255, 255, 255, 0.22)',
                    borderRadius: theme.borderRadius.xs,
                    paddingHorizontal: theme.spacing.xs,
                    paddingVertical: 2,
                    marginTop: theme.spacing.xs,
                  },
                ]}>
                <AppText variant="caption" color="textInverse" weight="700">
                  USE CODE: {rawItem.code}
                </AppText>
              </View>
            ) : null}
          </View>

          {rawItem.ctaLabel ? (
            <View
              style={[
                styles.ctaPill,
                theme.shadows.sm,
                {
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.borderRadius.pill,
                  paddingHorizontal: theme.spacing.sm,
                  paddingVertical: theme.spacing.xs,
                  marginLeft: theme.spacing.xs,
                },
              ]}>
              <AppText variant="label" color="primary" weight="700">
                {rawItem.ctaLabel}
              </AppText>
            </View>
          ) : null}
        </Pressable>
      </SectionContainer>
    );
  },
);

const styles = StyleSheet.create({
  stripContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBadge: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
  },
  codePill: {
    alignSelf: 'flex-start',
  },
  ctaPill: {
    minHeight: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
