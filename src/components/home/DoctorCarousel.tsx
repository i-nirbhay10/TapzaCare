import React, { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, View } from 'react-native';
import { resolveImageSource } from '../../assets/images';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import {
  DoctorCarouselItem,
  DoctorCarouselSection,
} from '../../types/config.types';
import { formatInr } from '../../utils/formatters';
import { AppButton } from '../common/AppButton';
import { AppText } from '../common/AppText';
import { Icon } from '../common/Icon';
import { SectionContainer } from './SectionContainer';

export interface DoctorCarouselProps {
  section: DoctorCarouselSection;
  index?: number;
  onSelectDoctor: (doctorId: string) => void;
  onViewAllPress: () => void;
}

const CARD_WIDTH = 282;

const DoctorAvatar: React.FC<{ uri?: string; name: string }> = ({
  uri,
  name,
}) => {
  const theme = useAppTheme();
  const [failed, setFailed] = useState(false);
  const initials = (name || 'Dr')
    .replace('Dr. ', '')
    .split(' ')
    .map(part => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={styles.avatarContainer}>
      {failed ? (
        <View
          style={[
            styles.avatarFallback,
            {
              backgroundColor: theme.colors.primaryLight,
              borderRadius: theme.borderRadius.md,
            },
          ]}>
          <AppText variant="h3" color="primary">
            {initials}
          </AppText>
        </View>
      ) : (
        <Image
          source={resolveImageSource(uri, 'doctor_ananya')}
          onError={() => setFailed(true)}
          style={[
            styles.avatarImage,
            {
              borderRadius: theme.borderRadius.md,
              backgroundColor: theme.colors.surfaceSubtle,
            },
          ]}
        />
      )}
      <View
        style={[
          styles.onlineIndicator,
          {
            backgroundColor: theme.colors.success,
            borderColor: theme.colors.surface,
            borderRadius: theme.borderRadius.pill,
          },
        ]}
      />
    </View>
  );
};

export const DoctorCarousel: React.FC<DoctorCarouselProps> = React.memo(
  ({ section, index = 0, onSelectDoctor, onViewAllPress }) => {
    const theme = useAppTheme();
    const { t } = useLocalization();

    const validItems = Array.isArray(section.items)
      ? section.items.filter(
          (item): item is DoctorCarouselItem =>
            Boolean(
              item &&
                typeof item === 'object' &&
                'doctorId' in item &&
                'name' in item,
            ),
        )
      : [];

    if (validItems.length === 0) {
      return null;
    }

    const isImageBg = section.background.kind === 'image';

    return (
      <SectionContainer
        sectionId={section.id}
        title={section.title}
        subtitle={section.subtitle}
        background={section.background}
        index={index}
        headerRight={
          <Pressable
            onPress={onViewAllPress}
            accessibilityRole="button"
            accessibilityLabel={t.viewAll}
            style={[
              styles.viewAllBtn,
              {
                backgroundColor: isImageBg
                  ? 'rgba(255,255,255,0.2)'
                  : theme.colors.surfaceSubtle,
                borderRadius: theme.borderRadius.pill,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: 6,
              },
            ]}>
            <AppText
              variant="label"
              color={isImageBg ? 'textInverse' : 'primary'}
              weight="700">
              {t.viewAll}
            </AppText>
          </Pressable>
        }>
        <FlatList
          testID="section-doctor-carousel"
          data={validItems}
          horizontal
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={CARD_WIDTH + theme.spacing.md}
          snapToAlignment="start"
          keyExtractor={item => item.id || item.doctorId}
          contentContainerStyle={{
            paddingHorizontal: theme.spacing.md,
            gap: theme.spacing.md,
          }}
          renderItem={({ item }) => {
            const fee =
              typeof item.consultationFee === 'number'
                ? item.consultationFee
                : 399;
            const languagesList = Array.isArray(item.languages)
              ? item.languages.join(', ')
              : 'English, Hindi, Telugu';

            return (
              <Pressable
                testID={`carousel-doctor-${item.doctorId}`}
                onPress={() => onSelectDoctor(item.doctorId)}
                accessibilityRole="button"
                accessibilityLabel={`${item.name}, ${item.specialty ?? ''}, ${formatInr(fee)}`}
                style={({ pressed }) => [
                  styles.card,
                  theme.shadows.md,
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
                  <DoctorAvatar uri={item.avatarUrl} name={item.name} />
                  <View
                    style={[
                      styles.infoCol,
                      { marginLeft: theme.spacing.sm },
                    ]}>
                    <View style={styles.ratingRow}>
                      <Icon name="star" size={14} color="#F59E0B" />
                      <AppText
                        variant="caption"
                        weight="700"
                        style={{ marginLeft: 3 }}>
                        {item.rating ?? 4.9}
                      </AppText>
                      {item.experienceYears ? (
                        <AppText
                          variant="caption"
                          color="textSecondary"
                          style={{ marginLeft: 6 }}>
                          • {item.experienceYears} {t.doctors.experience}
                        </AppText>
                      ) : null}
                    </View>

                    <AppText variant="h3" numberOfLines={1}>
                      {item.name}
                    </AppText>

                    <AppText
                      variant="bodySmall"
                      color="primary"
                      weight="700"
                      numberOfLines={1}>
                      {item.specialty || 'Specialist'}
                    </AppText>
                  </View>
                </View>

                <View
                  style={[
                    styles.metaBox,
                    {
                      backgroundColor: theme.colors.surfaceSubtle,
                      borderRadius: theme.borderRadius.sm,
                      padding: theme.spacing.xs,
                      marginTop: theme.spacing.sm,
                    },
                  ]}>
                  <View style={styles.metaRow}>
                    <Icon
                      name="clock"
                      size={14}
                      color={theme.colors.success}
                    />
                    <AppText
                      variant="caption"
                      color="success"
                      weight="700"
                      style={{ marginLeft: 4 }}>
                      {t.home.nextSlot}:{' '}
                      {item.nextAvailableSlot || 'Today, 10:00 AM'}
                    </AppText>
                  </View>
                  <AppText
                    variant="caption"
                    color="textSecondary"
                    numberOfLines={1}
                    style={{ marginTop: 3 }}>
                    {t.doctors.languages}: {languagesList}
                  </AppText>
                </View>

                <View
                  style={[
                    styles.footerRow,
                    {
                      marginTop: theme.spacing.sm,
                      paddingTop: theme.spacing.xs,
                      borderTopColor: theme.colors.border,
                    },
                  ]}>
                  <View>
                    <AppText variant="caption" color="textSecondary">
                      {t.doctors.consultationFee}
                    </AppText>
                    <AppText variant="h3" color="textPrimary" weight="700">
                      {formatInr(fee)}
                    </AppText>
                  </View>

                  <AppButton
                    label={t.bookNow}
                    onPress={() => onSelectDoctor(item.doctorId)}
                    variant="primary"
                    size="sm"
                    testID={`carousel-book-btn-${item.doctorId}`}
                  />
                </View>
              </Pressable>
            );
          }}
        />
      </SectionContainer>
    );
  },
);

const styles = StyleSheet.create({
  viewAllBtn: {
    minHeight: 34,
    justifyContent: 'center',
  },
  card: {
    width: CARD_WIDTH,
    borderWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarImage: {
    width: 62,
    height: 62,
  },
  avatarFallback: {
    width: 62,
    height: 62,
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 14,
    height: 14,
    borderWidth: 2,
  },
  infoCol: {
    flex: 1,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  metaBox: {
    width: '100%',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
  },
});
