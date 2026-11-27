import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { DoseTiming, Medicine } from '../../types/prescription.types';
import { AppText } from '../common/AppText';
import { Icon } from '../common/Icon';

export interface MedicineDoseCardProps {
  prescriptionId: string;
  medicine: Medicine;
  timing: DoseTiming;
  isTaken: boolean;
  onToggleTaken: (
    prescriptionId: string,
    medicineId: string,
    timing: DoseTiming,
  ) => void;
}

export const MedicineDoseCard: React.FC<MedicineDoseCardProps> = React.memo(
  ({ prescriptionId, medicine, timing, isTaken, onToggleTaken }) => {
    const theme = useAppTheme();
    const { t } = useLocalization();
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePress = () => {
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.96,
          duration: 80,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          damping: 12,
          stiffness: 220,
          useNativeDriver: true,
        }),
      ]).start();

      onToggleTaken(prescriptionId, medicine.id, timing);
    };

    const timingLabel =
      timing === 'morning'
        ? t.prescriptions.morning
        : timing === 'afternoon'
          ? t.prescriptions.afternoon
          : t.prescriptions.night;

    return (
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <Pressable
          testID={`dose-card-${prescriptionId}-${medicine.id}-${timing}`}
          onPress={handlePress}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: isTaken }}
          accessibilityLabel={`${medicine.name}, ${timingLabel} dose, ${medicine.dose}, ${
            isTaken ? t.prescriptions.taken : t.prescriptions.markTaken
          }`}
          style={[
            styles.card,
            {
              backgroundColor: isTaken
                ? theme.colors.successBackground
                : theme.colors.surface,
              borderColor: isTaken
                ? theme.colors.success
                : theme.colors.border,
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.md,
            },
          ]}>
          <View style={styles.leftCol}>
            <View style={styles.titleRow}>
              <Icon
                name="pill"
                size={18}
                color={
                  isTaken ? theme.colors.success : theme.colors.primary
                }
              />
              <AppText
                variant="h3"
                style={{ marginLeft: theme.spacing.xs, flex: 1 }}>
                {medicine.name}
              </AppText>
            </View>

            <AppText
              variant="body"
              color="textPrimary"
              weight="600"
              style={{ marginTop: 4 }}>
              {t.prescriptions.dosage}: {medicine.dose}
            </AppText>

            <View
              style={[
                styles.metaRow,
                { marginTop: 4, gap: theme.spacing.sm },
              ]}>
              <AppText variant="bodySmall" color="textSecondary">
                {t.prescriptions.duration}: {medicine.days}{' '}
                {t.prescriptions.days}
              </AppText>
              <AppText variant="bodySmall" color="primary" weight="600">
                • {timingLabel}
              </AppText>
            </View>

            {medicine.instructions ? (
              <AppText
                variant="caption"
                color="textSecondary"
                style={{ marginTop: 4 }}>
                {medicine.instructions}
              </AppText>
            ) : null}
          </View>

          {/* Accessible 48pt+ Dose Completion Toggle Button */}
          <View
            style={[
              styles.togglePill,
              {
                minHeight: theme.dimensions.minTouchTarget,
                paddingHorizontal: theme.spacing.md,
                borderRadius: theme.borderRadius.pill,
                backgroundColor: isTaken
                  ? theme.colors.success
                  : theme.colors.surfaceSubtle,
                borderColor: isTaken
                  ? theme.colors.success
                  : theme.colors.primary,
              },
            ]}>
            <Icon
              name={isTaken ? 'check' : 'clock'}
              size={18}
              color={
                isTaken ? theme.colors.textInverse : theme.colors.primary
              }
            />
            <AppText
              variant="label"
              color={isTaken ? 'textInverse' : 'primary'}
              weight="700"
              style={{ marginLeft: 6 }}>
              {isTaken ? t.prescriptions.taken : t.prescriptions.markTaken}
            </AppText>
          </View>
        </Pressable>
      </Animated.View>
    );
  },
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
  },
  leftCol: {
    flex: 1,
    paddingRight: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  togglePill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
});
