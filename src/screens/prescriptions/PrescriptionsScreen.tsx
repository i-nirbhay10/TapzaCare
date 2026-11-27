import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { AppHeader } from '../../components/common/AppHeader';
import { EmptyState } from '../../components/common/EmptyState';
import { ErrorState } from '../../components/common/ErrorState';
import { PrescriptionListSkeleton } from '../../components/common/Skeleton';
import { MedicineSchedule } from '../../components/prescription/MedicineSchedule';
import { PrescriptionCard } from '../../components/prescription/PrescriptionCard';
import { usePrescriptions } from '../../hooks/usePrescriptions';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { RootStackParamList } from '../../types/navigation.types';
import { Prescription } from '../../types/prescription.types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export const PrescriptionsScreen: React.FC = () => {
  const theme = useAppTheme();
  const { t } = useLocalization();
  const navigation = useNavigation<NavProp>();

  const {
    prescriptions,
    isDoseTaken,
    toggleDose,
    isLoading,
    isError,
    error,
    refetch,
  } = usePrescriptions();

  const handleOpenDetails = useCallback(
    (prescriptionId: string) => {
      navigation.navigate('PrescriptionDetails', { prescriptionId });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: Prescription }) => (
      <PrescriptionCard prescription={item} onPress={handleOpenDetails} />
    ),
    [handleOpenDetails],
  );

  const primaryPrescription = prescriptions[0];

  return (
    <View
      testID="prescriptions-screen"
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}>
      <AppHeader
        title={t.prescriptions.screenTitle}
        subtitle="Digital Rx & Daily Dose Tracker"
        onBackPress={navigation.canGoBack() ? () => navigation.goBack() : undefined}
      />

      {isLoading ? (
        <PrescriptionListSkeleton />
      ) : isError ? (
        <ErrorState
          title="Unable to Load Prescriptions"
          message={
            error instanceof Error
              ? error.message
              : 'Please check your network settings and retry.'
          }
          onRetry={refetch}
        />
      ) : prescriptions.length === 0 ? (
        <EmptyState
          title={t.prescriptions.emptyTitle}
          message={t.prescriptions.emptyMessage}
          icon="prescription"
        />
      ) : (
        <FlatList
          testID="prescriptions-flatlist"
          data={prescriptions}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            padding: theme.spacing.md,
            gap: theme.spacing.md,
            paddingBottom: theme.spacing.xxxl,
          }}
          ListFooterComponent={
            primaryPrescription ? (
              <View style={{ marginTop: theme.spacing.md }}>
                <MedicineSchedule
                  prescriptionId={primaryPrescription.id}
                  medicines={primaryPrescription.medicines}
                  isDoseTaken={(rxId, medId, timing) =>
                    isDoseTaken(rxId, medId, timing)
                  }
                  onToggleDose={(rxId, medId, timing) => {
                    toggleDose(rxId, medId, timing);
                  }}
                />
              </View>
            ) : undefined
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
