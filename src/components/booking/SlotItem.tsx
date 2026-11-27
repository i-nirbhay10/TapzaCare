import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { TimeSlot } from '../../types/booking.types';
import { AppText } from '../common/AppText';

export interface SlotItemProps {
  slot: TimeSlot;
  isSelected: boolean;
  isOptimisticHolding?: boolean;
  onSelect: (slot: TimeSlot) => void;
}

export const SlotItem: React.FC<SlotItemProps> = React.memo(
  ({ slot, isSelected, isOptimisticHolding = false, onSelect }) => {
    const theme = useAppTheme();
    const { t } = useLocalization();
    const isUnavailable = !slot.isAvailable && !isOptimisticHolding;

    const getBackgroundColor = (): string => {
      if (isUnavailable) {
        return theme.colors.surfaceSubtle;
      }
      if (isSelected) {
        return theme.colors.primary;
      }
      return theme.colors.surface;
    };

    const getBorderColor = (): string => {
      if (isUnavailable) {
        return theme.colors.border;
      }
      if (isSelected) {
        return theme.colors.primary;
      }
      return theme.colors.borderStrong;
    };

    return (
      <Pressable
        testID={`slot-item-${slot.id}`}
        disabled={isUnavailable}
        onPress={() => {
          if (slot.isAvailable) {
            onSelect(slot);
          }
        }}
        accessibilityRole="button"
        accessibilityLabel={`${slot.time} ${
          isUnavailable ? t.booking.slotUnavailable : 'Available'
        }`}
        accessibilityState={{
          selected: isSelected,
          disabled: isUnavailable,
        }}
        style={[
          styles.pill,
          {
            minHeight: theme.dimensions.minTouchTarget,
            borderRadius: theme.borderRadius.md,
            backgroundColor: getBackgroundColor(),
            borderColor: getBorderColor(),
            paddingHorizontal: theme.spacing.sm,
            paddingVertical: theme.spacing.xs,
          },
        ]}>
        <AppText
          variant="subtitle"
          color={
            isUnavailable
              ? 'textMuted'
              : isSelected
                ? 'textInverse'
                : 'textPrimary'
          }
          style={isUnavailable ? styles.strikethrough : undefined}>
          {slot.time}
        </AppText>

        {isUnavailable ? (
          <View style={{ marginTop: 2 }}>
            <AppText variant="caption" color="textMuted">
              {t.booking.slotUnavailable}
            </AppText>
          </View>
        ) : null}
      </Pressable>
    );
  },
);

const styles = StyleSheet.create({
  pill: {
    width: '31.5%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  strikethrough: {
    textDecorationLine: 'line-through',
  },
});
