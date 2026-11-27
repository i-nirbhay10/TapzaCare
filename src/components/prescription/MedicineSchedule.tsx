import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import {
  DoseTiming,
  Medicine,
} from '../../types/prescription.types';
import { AppText } from '../common/AppText';
import { Icon, IconName } from '../common/Icon';
import { MedicineDoseCard } from './MedicineDoseCard';

export interface MedicineScheduleProps {
  prescriptionId: string;
  medicines: Medicine[];
  isDoseTaken: (
    prescriptionId: string,
    medicineId: string,
    timing: DoseTiming,
  ) => boolean;
  onToggleDose: (
    prescriptionId: string,
    medicineId: string,
    timing: DoseTiming,
  ) => void;
}

const TIMING_ORDER: DoseTiming[] = ['morning', 'afternoon', 'night'];

export const MedicineSchedule: React.FC<MedicineScheduleProps> = ({
  prescriptionId,
  medicines,
  isDoseTaken,
  onToggleDose,
}) => {
  const theme = useAppTheme();
  const { t } = useLocalization();

  const groupedByTiming = useMemo(() => {
    const groups: Record<DoseTiming, Medicine[]> = {
      morning: [],
      afternoon: [],
      night: [],
    };

    for (const med of medicines) {
      for (const period of med.timing) {
        if (groups[period]) {
          groups[period].push(med);
        }
      }
    }

    return groups;
  }, [medicines]);

  const progressStats = useMemo(() => {
    let totalDoses = 0;
    let completedDoses = 0;

    for (const period of TIMING_ORDER) {
      for (const med of groupedByTiming[period]) {
        totalDoses += 1;
        if (isDoseTaken(prescriptionId, med.id, period)) {
          completedDoses += 1;
        }
      }
    }

    return { totalDoses, completedDoses };
  }, [groupedByTiming, isDoseTaken, prescriptionId]);

  const getTimingMeta = (
    period: DoseTiming,
  ): { title: string; icon: IconName; timeHint: string } => {
    switch (period) {
      case 'morning':
        return {
          title: t.prescriptions.morning,
          icon: 'sun',
          timeHint: '08:00 AM – 10:00 AM',
        };
      case 'afternoon':
        return {
          title: t.prescriptions.afternoon,
          icon: 'sunset',
          timeHint: '01:00 PM – 02:30 PM',
        };
      case 'night':
        return {
          title: t.prescriptions.night,
          icon: 'moon',
          timeHint: '08:30 PM – 10:00 PM',
        };
    }
  };

  return (
    <View testID="medicine-schedule" style={{ gap: theme.spacing.lg }}>
      {/* Reminder & Daily Completion Summary Card */}
      <View
        style={[
          styles.reminderBanner,
          theme.shadows.sm,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.lg,
            borderColor: theme.colors.primary,
            padding: theme.spacing.md,
          },
        ]}>
        <View style={styles.reminderTopRow}>
          <View
            style={[
              styles.bellCircle,
              {
                backgroundColor: theme.colors.primaryLight,
                borderRadius: theme.borderRadius.pill,
              },
            ]}>
            <Icon name="bell" size={22} color={theme.colors.primary} />
          </View>

          <View style={{ marginLeft: theme.spacing.sm, flex: 1 }}>
            <AppText variant="h3">{t.prescriptions.reminderBannerTitle}</AppText>
            <AppText variant="bodySmall" color="textSecondary">
              {t.prescriptions.reminderBannerSubtitle}
            </AppText>
          </View>

          <View
            testID="dose-progress-badge"
            style={[
              styles.progressPill,
              {
                backgroundColor:
                  progressStats.completedDoses === progressStats.totalDoses &&
                  progressStats.totalDoses > 0
                    ? theme.colors.successBackground
                    : theme.colors.surfaceSubtle,
                borderRadius: theme.borderRadius.pill,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: 6,
              },
            ]}>
            <AppText
              variant="label"
              color={
                progressStats.completedDoses === progressStats.totalDoses &&
                progressStats.totalDoses > 0
                  ? 'success'
                  : 'primary'
              }
              weight="700">
              {progressStats.completedDoses}/{progressStats.totalDoses}{' '}
              {t.prescriptions.dailyProgress}
            </AppText>
          </View>
        </View>
      </View>

      {/* Morning, Afternoon, Night Groups */}
      {TIMING_ORDER.map(period => {
        const medsInPeriod = groupedByTiming[period];
        if (medsInPeriod.length === 0) {
          return null;
        }
        const meta = getTimingMeta(period);

        return (
          <View
            key={period}
            testID={`schedule-group-${period}`}
            style={{ gap: theme.spacing.sm }}>
            <View style={styles.periodHeader}>
              <View style={styles.periodTitleRow}>
                <Icon
                  name={meta.icon}
                  size={20}
                  color={theme.colors.primary}
                />
                <AppText
                  variant="h2"
                  style={{ marginLeft: theme.spacing.xs }}>
                  {meta.title}
                </AppText>
              </View>
              <AppText variant="caption" color="textSecondary" weight="600">
                {meta.timeHint}
              </AppText>
            </View>

            {medsInPeriod.map(medicine => (
              <MedicineDoseCard
                key={`${prescriptionId}_${medicine.id}_${period}`}
                prescriptionId={prescriptionId}
                medicine={medicine}
                timing={period}
                isTaken={isDoseTaken(prescriptionId, medicine.id, period)}
                onToggleTaken={onToggleDose}
              />
            ))}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  reminderBanner: {
    borderWidth: 1.5,
  },
  reminderTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bellCircle: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressPill: {
    marginLeft: 8,
  },
  periodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  periodTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
