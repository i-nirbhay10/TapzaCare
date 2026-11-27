import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { AppHeader } from '../../components/common/AppHeader';
import { AppText } from '../../components/common/AppText';
import { EmptyState } from '../../components/common/EmptyState';
import { ErrorState } from '../../components/common/ErrorState';
import { Icon } from '../../components/common/Icon';
import { LoadingIndicator } from '../../components/common/LoadingIndicator';
import { MedicineSchedule } from '../../components/prescription/MedicineSchedule';
import { usePrescriptions } from '../../hooks/usePrescriptions';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { RootStackParamList } from '../../types/navigation.types';
import { formatReadableDate } from '../../utils/dateUtils';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'PrescriptionDetails'
>;

export const PrescriptionDetailsScreen: React.FC<Props> = ({
  navigation,
  route,
}) => {
  const { prescriptionId } = route.params;
  const theme = useAppTheme();
  const { t } = useLocalization();

  const {
    prescriptions,
    isDoseTaken,
    toggleDose,
    isLoading,
    isError,
    error,
    refetch,
  } = usePrescriptions();

  const prescription = prescriptions.find(item => item.id === prescriptionId);

  if (isLoading) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: theme.colors.background },
        ]}>
        <AppHeader
          title={t.prescriptions.detailsTitle}
          onBackPress={() => navigation.goBack()}
        />
        <LoadingIndicator label="Loading prescription details..." />
      </View>
    );
  }

  if (isError) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: theme.colors.background },
        ]}>
        <AppHeader
          title={t.prescriptions.detailsTitle}
          onBackPress={() => navigation.goBack()}
        />
        <ErrorState
          title="Could Not Load Prescription"
          message={
            error instanceof Error
              ? error.message
              : 'Please check your connection and try again.'
          }
          onRetry={refetch}
        />
      </View>
    );
  }

  if (!prescription) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: theme.colors.background },
        ]}>
        <AppHeader
          title={t.prescriptions.detailsTitle}
          onBackPress={() => navigation.goBack()}
        />
        <EmptyState
          title={t.prescriptions.emptyTitle}
          message={t.prescriptions.emptyMessage}
        />
      </View>
    );
  }

  return (
    <View
      testID="prescription-details-screen"
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}>
      <AppHeader
        title={t.prescriptions.detailsTitle}
        subtitle={`${prescription.doctorName} • ${formatReadableDate(
          prescription.issueDate,
        )}`}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.lg,
          paddingBottom: theme.spacing.xxxl,
        }}>
        {/* Doctor & Clinic Summary Card */}
        <View
          style={[
            styles.summaryCard,
            theme.shadows.sm,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.lg,
              borderColor: theme.colors.border,
              padding: theme.spacing.md,
            },
          ]}>
          <View style={styles.doctorRow}>
            <View
              style={[
                styles.iconBadge,
                {
                  backgroundColor: theme.colors.surfaceSubtle,
                  borderRadius: theme.borderRadius.md,
                },
              ]}>
              <Icon
                name="stethoscope"
                size={24}
                color={theme.colors.primary}
              />
            </View>
            <View style={{ marginLeft: theme.spacing.sm, flex: 1 }}>
              <AppText variant="h2">{prescription.doctorName}</AppText>
              <AppText variant="subtitle" color="primary">
                {prescription.doctorSpecialty}
              </AppText>
              <AppText variant="bodySmall" color="textSecondary">
                {prescription.clinicName} — {prescription.clinicAddress}
              </AppText>
            </View>
          </View>

          <View
            style={[
              styles.diagnosisBox,
              {
                backgroundColor: theme.colors.surfaceSubtle,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.sm,
                marginTop: theme.spacing.md,
              },
            ]}>
            <AppText variant="label" color="primary">
              {t.prescriptions.diagnosis}
            </AppText>
            <AppText variant="subtitle" style={{ marginTop: 2 }}>
              {prescription.diagnosis}
            </AppText>
            {prescription.notes ? (
              <AppText
                variant="bodySmall"
                color="textSecondary"
                style={{ marginTop: 4 }}>
                {prescription.notes}
              </AppText>
            ) : null}
          </View>
        </View>

        {/* Daily Medicine Schedule grouped by Morning / Afternoon / Night */}
        <MedicineSchedule
          prescriptionId={prescription.id}
          medicines={prescription.medicines}
          isDoseTaken={(rxId, medId, timing) =>
            isDoseTaken(rxId, medId, timing)
          }
          onToggleDose={(rxId, medId, timing) => {
            toggleDose(rxId, medId, timing);
          }}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  summaryCard: {
    borderWidth: 1,
  },
  doctorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBadge: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diagnosisBox: {
    width: '100%',
  },
});
