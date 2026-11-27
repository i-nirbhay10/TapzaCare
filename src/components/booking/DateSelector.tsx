import React from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useAppTheme } from '../../theme/ThemeProvider';
import { UpcomingDateOption } from '../../utils/dateUtils';
import { AppText } from '../common/AppText';

export interface DateSelectorProps {
  dates: UpcomingDateOption[];
  selectedDate: string;
  onSelectDate: (dateString: string) => void;
}

export const DateSelector: React.FC<DateSelectorProps> = ({
  dates,
  selectedDate,
  onSelectDate,
}) => {
  const theme = useAppTheme();

  return (
    <View testID="date-selector">
      <FlatList
        data={dates}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.dateString}
        contentContainerStyle={{
          gap: theme.spacing.sm,
          paddingVertical: theme.spacing.xs,
        }}
        renderItem={({ item }) => {
          const isSelected = item.dateString === selectedDate;
          const isDisabled = item.isDisabled;

          const bgColor = isDisabled
            ? theme.colors.surfaceSubtle
            : isSelected
              ? theme.colors.primary
              : theme.colors.surface;

          const textColor = isDisabled
            ? 'textMuted'
            : isSelected
              ? 'textInverse'
              : 'textPrimary';

          return (
            <Pressable
              testID={`date-pill-${item.dateString}`}
              disabled={isDisabled}
              onPress={() => onSelectDate(item.dateString)}
              accessibilityRole="button"
              accessibilityLabel={`${item.dayShort}, ${item.dayNumber} ${item.monthShort}`}
              accessibilityState={{
                selected: isSelected,
                disabled: isDisabled,
              }}
              style={[
                styles.dateCard,
                {
                  minWidth: 54,
                  minHeight: 62,
                  borderRadius: theme.borderRadius.md,
                  backgroundColor: bgColor,
                  borderColor: isSelected
                    ? theme.colors.primary
                    : theme.colors.border,
                  opacity: isDisabled ? 0.55 : 1,
                  paddingVertical: theme.spacing.xs,
                  paddingHorizontal: theme.spacing.xs,
                },
              ]}>
              <AppText
                variant="caption"
                color={
                  isDisabled
                    ? 'textMuted'
                    : isSelected
                      ? 'textInverse'
                      : 'textSecondary'
                }
                weight="500">
                {item.dayShort}
              </AppText>
              <AppText
                variant="h3"
                color={textColor}
                style={{ marginVertical: 1 }}>
                {item.dayNumber}
              </AppText>
              <AppText
                variant="caption"
                color={
                  isDisabled
                    ? 'textMuted'
                    : isSelected
                      ? 'textInverse'
                      : 'textSecondary'
                }>
                {isDisabled ? 'Closed' : item.monthShort}
              </AppText>
            </Pressable>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  dateCard: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
