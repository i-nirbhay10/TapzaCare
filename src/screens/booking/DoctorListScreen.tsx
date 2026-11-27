import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { DoctorCard } from '../../components/booking/DoctorCard';
import { AppHeader } from '../../components/common/AppHeader';
import { AppText } from '../../components/common/AppText';
import { EmptyState } from '../../components/common/EmptyState';
import { ErrorState } from '../../components/common/ErrorState';
import { Icon } from '../../components/common/Icon';
import { DoctorListSkeleton } from '../../components/common/Skeleton';
import { useDoctors } from '../../hooks/useDoctors';
import { useLocalization } from '../../localization';
import { useAppTheme } from '../../theme/ThemeProvider';
import { Doctor } from '../../types/doctor.types';
import { RootStackParamList } from '../../types/navigation.types';

type Props = NativeStackScreenProps<RootStackParamList, 'DoctorList'>;

export const DoctorListScreen: React.FC<Props> = ({ navigation, route }) => {
  const theme = useAppTheme();
  const { t } = useLocalization();

  const [selectedSpecialty, setSelectedSpecialty] = useState<string>(
    route.params?.specialty ?? 'All',
  );
  const [searchQuery, setSearchQuery] = useState<string>(
    route.params?.initialSearch ?? '',
  );

  const {
    doctors,
    specialties,
    isLoading,
    isError,
    error,
    refetch,
  } = useDoctors({
    specialtyFilter: selectedSpecialty,
    searchQuery,
  });

  const handleSelectDoctor = useCallback(
    (doctorId: string) => {
      navigation.navigate('DoctorDetails', { doctorId });
    },
    [navigation],
  );

  const handleClearFilters = useCallback(() => {
    setSelectedSpecialty('All');
    setSearchQuery('');
  }, []);

  const renderDoctorItem = useCallback(
    ({ item }: { item: Doctor }) => (
      <DoctorCard doctor={item} onPress={handleSelectDoctor} />
    ),
    [handleSelectDoctor],
  );

  return (
    <View
      testID="doctor-list-screen"
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}>
      <AppHeader
        title={t.doctors.screenTitle}
        subtitle="Tapza Care Clinic, Hyderabad"
        onBackPress={() => navigation.goBack()}
      />

      {/* Search Bar & Specialty Filter Header */}
      <View
        style={{
          backgroundColor: theme.colors.surface,
          paddingHorizontal: theme.spacing.md,
          paddingTop: theme.spacing.sm,
          paddingBottom: theme.spacing.sm,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        }}>
        <View
          style={[
            styles.searchBox,
            {
              backgroundColor: theme.colors.background,
              borderRadius: theme.borderRadius.md,
              borderColor: theme.colors.border,
              paddingHorizontal: theme.spacing.sm,
              minHeight: theme.dimensions.minTouchTarget,
            },
          ]}>
          <Icon name="search" size={18} color={theme.colors.textSecondary} />
          <TextInput
            testID="doctor-search-input"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={t.doctors.searchPlaceholder}
            placeholderTextColor={theme.colors.textMuted}
            style={[
              theme.typography.body,
              styles.searchInput,
              {
                color: theme.colors.textPrimary,
                marginLeft: theme.spacing.xs,
              },
            ]}
          />
          {searchQuery.length > 0 ? (
            <Pressable
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              style={styles.clearBtn}>
              <Icon name="close" size={16} color={theme.colors.textSecondary} />
            </Pressable>
          ) : null}
        </View>

        <FlatList
          data={specialties}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item}
          style={{ marginTop: theme.spacing.sm }}
          contentContainerStyle={{ gap: theme.spacing.xs }}
          renderItem={({ item }) => {
            const isSelected = item === selectedSpecialty;
            return (
              <Pressable
                testID={`specialty-filter-${item}`}
                onPress={() => setSelectedSpecialty(item)}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                style={[
                  styles.filterChip,
                  {
                    minHeight: 30,
                    paddingHorizontal: theme.spacing.sm,
                    borderRadius: theme.borderRadius.pill,
                    backgroundColor: isSelected
                      ? theme.colors.primary
                      : theme.colors.surfaceSubtle,
                    borderColor: isSelected
                      ? theme.colors.primary
                      : theme.colors.border,
                  },
                ]}>
                <AppText
                  variant="label"
                  color={isSelected ? 'textInverse' : 'textPrimary'}>
                  {item === 'All' ? t.doctors.allSpecialties : item}
                </AppText>
              </Pressable>
            );
          }}
        />
      </View>

      {isLoading ? (
        <DoctorListSkeleton />
      ) : isError ? (
        <ErrorState
          title={t.doctors.errorTitle}
          message={
            error instanceof Error ? error.message : t.doctors.errorMessage
          }
          onRetry={refetch}
        />
      ) : doctors.length === 0 ? (
        <EmptyState
          title={t.doctors.emptyTitle}
          message={t.doctors.emptyMessage}
          icon="stethoscope"
          actionLabel="Reset Filters"
          onActionPress={handleClearFilters}
        />
      ) : (
        <FlatList
          testID="doctors-flatlist"
          data={doctors}
          keyExtractor={item => item.id}
          renderItem={renderDoctorItem}
          contentContainerStyle={{
            padding: theme.spacing.md,
            gap: theme.spacing.md,
            paddingBottom: theme.spacing.xxl,
          }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 8,
  },
  clearBtn: {
    padding: 6,
  },
  filterChip: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
