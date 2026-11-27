import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { resolveImageSource } from '../../assets/images';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { Doctor } from '../../types/doctor.types';
import { formatInr } from '../../utils/formatters';
import { AppButton } from '../common/AppButton';
import { AppText } from '../common/AppText';
import { Icon } from '../common/Icon';

export interface DoctorCardProps {
  doctor: Doctor;
  onPress: (doctorId: string) => void;
}

export const DoctorCard: React.FC<DoctorCardProps> = React.memo(
  ({ doctor, onPress }) => {
    const theme = useAppTheme();
    const { t } = useLocalization();
    const [imgError, setImgError] = useState(false);

    const initials = doctor.name
      .replace('Dr. ', '')
      .split(' ')
      .map(w => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return (
      <Pressable
        testID={`doctor-card-${doctor.id}`}
        onPress={() => onPress(doctor.id)}
        accessibilityRole="button"
        accessibilityLabel={`${doctor.name}, ${doctor.specialty}, ${formatInr(doctor.consultationFee)}`}
        style={({ pressed }) => [
          styles.card,
          theme.shadows.sm,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.lg,
            borderColor: pressed ? theme.colors.primary : theme.colors.border,
            padding: theme.spacing.md,
          },
        ]}>
        <View style={styles.topRow}>
          {imgError ? (
            <View
              style={[
                styles.avatarFallback,
                {
                  backgroundColor: theme.colors.primaryLight,
                  borderRadius: theme.borderRadius.md,
                },
              ]}>
              <AppText variant="h2" color="primary">
                {initials}
              </AppText>
            </View>
          ) : (
            <Image
              source={resolveImageSource(doctor.avatarUrl, 'doctor_ananya')}
              onError={() => setImgError(true)}
              style={[
                styles.avatar,
                {
                  borderRadius: theme.borderRadius.md,
                  backgroundColor: theme.colors.surfaceSubtle,
                },
              ]}
            />
          )}

          <View style={[styles.infoCol, { marginLeft: theme.spacing.md }]}>
            <View style={styles.badgeRow}>
              <View
                style={[
                  styles.availBadge,
                  {
                    backgroundColor: theme.colors.successBackground,
                    borderRadius: theme.borderRadius.pill,
                    paddingHorizontal: theme.spacing.xs,
                    paddingVertical: 2,
                  },
                ]}>
                <AppText variant="caption" color="success" weight="700">
                  ● {t.doctors.availableToday}
                </AppText>
              </View>

              <View style={styles.ratingWrap}>
                <Icon name="star" size={14} color="#F59E0B" />
                <AppText
                  variant="caption"
                  weight="700"
                  style={{ marginLeft: 3 }}>
                  {doctor.rating} ({doctor.reviewCount})
                </AppText>
              </View>
            </View>

            <AppText variant="h2" style={{ marginTop: 4 }}>
              {doctor.name}
            </AppText>
            <AppText variant="subtitle" color="primary">
              {doctor.specialty}
            </AppText>
            <AppText
              variant="bodySmall"
              color="textSecondary"
              style={{ marginTop: 2 }}>
              {doctor.experienceYears} {t.doctors.experience} •{' '}
              {doctor.clinic.area}, {doctor.clinic.city}
            </AppText>
          </View>
        </View>

        <View
          style={[
            styles.metaBand,
            {
              backgroundColor: theme.colors.surfaceSubtle,
              borderRadius: theme.borderRadius.sm,
              paddingHorizontal: theme.spacing.sm,
              paddingVertical: theme.spacing.xs,
              marginTop: theme.spacing.sm,
            },
          ]}>
          <AppText variant="bodySmall" color="textSecondary">
            {t.doctors.languages}:{' '}
            <AppText variant="bodySmall" color="textPrimary" weight="600">
              {doctor.languages.join(', ')}
            </AppText>
          </AppText>
          <AppText
            variant="bodySmall"
            color="success"
            weight="600"
            style={{ marginTop: 2 }}>
            {t.home.nextSlot}: {doctor.nextAvailableLabel}
          </AppText>
        </View>

        <View
          style={[
            styles.bottomRow,
            {
              marginTop: theme.spacing.md,
              paddingTop: theme.spacing.sm,
              borderTopColor: theme.colors.border,
            },
          ]}>
          <View>
            <AppText variant="caption" color="textSecondary">
              {t.doctors.consultationFee}
            </AppText>
            <AppText variant="h2" color="textPrimary">
              {formatInr(doctor.consultationFee)}
            </AppText>
          </View>

          <AppButton
            label={t.bookAppointment}
            onPress={() => onPress(doctor.id)}
            variant="primary"
            size="md"
            rightIcon="chevron-right"
            testID={`doctor-book-btn-${doctor.id}`}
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
    alignItems: 'flex-start',
  },
  avatar: {
    width: 72,
    height: 72,
  },
  avatarFallback: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCol: {
    flex: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  availBadge: {
    alignSelf: 'flex-start',
  },
  ratingWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaBand: {
    width: '100%',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
  },
});
