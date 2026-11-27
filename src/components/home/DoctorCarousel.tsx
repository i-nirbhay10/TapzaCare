import React, { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, View } from 'react-native';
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

const DoctorAvatar: React.FC<{ uri: string; name: string }> = ({
  uri,
  name,
}) => {
  const theme = useAppTheme();
  const [failed, setFailed] = useState(false);
  const initials = name
    .replace('Dr. ', '')
    .split(' ')
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (failed || !uri) {
    return (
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
    );
  }

  return (
    <Image
      source={{ uri }}
      onError={() => setFailed(true)}
      style={[
        styles.avatarImage,
        {
          borderRadius: theme.borderRadius.md,
          backgroundColor: theme.colors.surfaceSubtle,
        },
      ]}
    />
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
                  ? 'rgba(255,255,255,0.18)'
                  : theme.colors.surfaceSubtle,
                borderRadius: theme.borderRadius.pill,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: 6,
              },
            ]}>
            <AppText
              variant="label"
              color={isImageBg ? 'textInverse' : 'primary'}>
              {t.viewAll}
            </AppText>
          </Pressable>
        }>
        <FlatList
          testID="section-doctor-carousel"
          data={validItems}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id}
          contentContainerStyle={{
            paddingHorizontal: theme.spacing.md,
            gap: theme.spacing.md,
          }}
          renderItem={({ item }) => (
            <Pressable
              testID={`carousel-doctor-${item.doctorId}`}
              onPress={() => onSelectDoctor(item.doctorId)}
              accessibilityRole="button"
              accessibilityLabel={`${item.name}, ${item.specialty}, ${formatInr(item.consultationFee)}`}
              style={[
                styles.card,
                theme.shadows.md,
                {
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.borderRadius.lg,
                  borderColor: theme.colors.border,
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
                      {item.rating}
                    </AppText>
                    <AppText
                      variant="caption"
                      color="textSecondary"
                      style={{ marginLeft: 6 }}>
                      • {item.experienceYears} {t.doctors.experience}
                    </AppText>
                  </View>

                  <AppText variant="h3" numberOfLines={1}>
                    {item.name}
                  </AppText>

                  <AppText
                    variant="bodySmall"
                    color="primary"
                    weight="600"
                    numberOfLines={1}>
                    {item.specialty}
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
                    {t.home.nextSlot}: {item.nextAvailableSlot}
                  </AppText>
                </View>
                <AppText
                  variant="caption"
                  color="textSecondary"
                  numberOfLines={1}
                  style={{ marginTop: 3 }}>
                  {t.doctors.languages}: {item.languages.join(', ')}
                </AppText>
              </View>

              <View
                style={[
                  styles.footerRow,
                  { marginTop: theme.spacing.sm },
                ]}>
                <View>
                  <AppText variant="caption" color="textSecondary">
                    {t.doctors.consultationFee}
                  </AppText>
                  <AppText variant="h3" color="textPrimary">
                    {formatInr(item.consultationFee)}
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
          )}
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
    width: 278,
    borderWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarImage: {
    width: 60,
    height: 60,
  },
  avatarFallback: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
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
  },
});
