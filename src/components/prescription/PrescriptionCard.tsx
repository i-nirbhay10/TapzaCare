import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { Prescription } from '../../types/prescription.types';
import { formatReadableDate } from '../../utils/dateUtils';
import { AppButton } from '../common/AppButton';
import { AppText } from '../common/AppText';
import { Icon } from '../common/Icon';

export interface PrescriptionCardProps {
  prescription: Prescription;
  onPress: (prescriptionId: string) => void;
}

export const PrescriptionCard: React.FC<PrescriptionCardProps> = React.memo(
  ({ prescription, onPress }) => {
    const theme = useAppTheme();
    const { t } = useLocalization();

    return (
      <Pressable
        testID={`prescription-card-${prescription.id}`}
        onPress={() => onPress(prescription.id)}
        accessibilityRole="button"
        accessibilityLabel={`${prescription.doctorName}, ${prescription.clinicName}, ${prescription.medicines.length} medicines`}
        style={({ pressed }) => [
          styles.card,
          theme.shadows.sm,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.lg,
            borderColor: pressed
              ? theme.colors.primary
              : theme.colors.border,
            padding: theme.spacing.md,
          },
        ]}>
        <View style={styles.topRow}>
          <View
            style={[
              styles.iconBox,
              {
                backgroundColor: theme.colors.surfaceSubtle,
                borderRadius: theme.borderRadius.md,
              },
            ]}>
            <Icon
              name="prescription"
              size={24}
              color={theme.colors.primary}
            />
          </View>

          <View
            style={[
              styles.headerCol,
              { marginLeft: theme.spacing.sm },
            ]}>
            <AppText variant="h2">{prescription.doctorName}</AppText>
            <AppText variant="bodySmall" color="primary" weight="600">
              {prescription.doctorSpecialty} • {prescription.clinicName}
            </AppText>
          </View>

          <View
            style={[
              styles.countBadge,
              {
                backgroundColor: theme.colors.primaryLight,
                borderRadius: theme.borderRadius.pill,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: 4,
              },
            ]}>
            <AppText variant="caption" color="primary" weight="700">
              {prescription.medicines.length} {t.prescriptions.medicinesCount}
            </AppText>
          </View>
        </View>

        <View
          style={[
            styles.metaBand,
            {
              backgroundColor: theme.colors.surfaceSubtle,
              borderRadius: theme.borderRadius.sm,
              padding: theme.spacing.sm,
              marginTop: theme.spacing.sm,
            },
          ]}>
          <AppText variant="bodySmall" color="textSecondary">
            {t.prescriptions.diagnosis}:{' '}
            <AppText variant="bodySmall" color="textPrimary" weight="600">
              {prescription.diagnosis}
            </AppText>
          </AppText>
          <AppText
            variant="caption"
            color="textSecondary"
            style={{ marginTop: 4 }}>
            {t.prescriptions.issuedOn}:{' '}
            {formatReadableDate(prescription.issueDate)}
          </AppText>
        </View>

        <View style={{ marginTop: theme.spacing.sm }}>
          <AppButton
            label={t.viewPrescription}
            onPress={() => onPress(prescription.id)}
            variant="outline"
            size="sm"
            rightIcon="chevron-right"
            fullWidth
            testID={`view-prescription-btn-${prescription.id}`}
          />
        </View>
      </Pressable>
    );
  },
);

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCol: {
    flex: 1,
    paddingRight: 8,
  },
  countBadge: {
    alignSelf: 'flex-start',
  },
  metaBand: {
    width: '100%',
  },
});
