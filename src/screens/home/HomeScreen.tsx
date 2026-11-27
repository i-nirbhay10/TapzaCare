import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useMemo, useRef } from 'react';
import {
  Animated,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';
import { OfflineBanner } from '../../components/common/OfflineBanner';
import { HomeSkeleton } from '../../components/common/Skeleton';
import { HomeHeader } from '../../components/home/HomeHeader';
import { SectionRenderer } from '../../components/home/SectionRenderer';
import { useHomeConfig } from '../../hooks/useHomeConfig';
import { useAppControl } from '../../store/AppControlContext';
import { useAppTheme } from '../../theme/ThemeProvider';
import {
  BaseSectionConfig,
  CategoryChipItem,
  OfferStripItem,
  QuickActionTarget,
  ServiceGridItem,
} from '../../types/config.types';
import { RootStackParamList } from '../../types/navigation.types';

type HomeNavProp = NativeStackNavigationProp<RootStackParamList>;

export const HomeScreen: React.FC = () => {
  const theme = useAppTheme();
  const navigation = useNavigation<HomeNavProp>();
  const { configVariant } = useAppControl();
  const {
    config,
    source,
    isLoading,
    isFetching,
    refetchConfig,
    switchConfigVariant,
  } = useHomeConfig();

  const scrollY = useRef(new Animated.Value(0)).current;

  const visibleSections = useMemo(
    () =>
      Array.isArray(config.sections)
        ? config.sections.filter(sec => sec.visible !== false)
        : [],
    [config.sections],
  );

  const handleBookDoctorPress = useCallback(() => {
    navigation.navigate('DoctorList');
  }, [navigation]);

  const handleSearchPress = useCallback(() => {
    navigation.navigate('DoctorList');
  }, [navigation]);

  const handleSelectCategory = useCallback(
    (category: CategoryChipItem) => {
      if (
        category.id.includes('pharmacy') ||
        category.id.includes('reminders')
      ) {
        navigation.navigate('Prescriptions');
        return;
      }
      navigation.navigate('DoctorList', {
        specialty: category.specialtyFilter ?? 'All',
      });
    },
    [navigation],
  );

  const handleQuickActionPress = useCallback(
    (target: QuickActionTarget) => {
      switch (target) {
        case 'book_doctor':
          navigation.navigate('DoctorList');
          break;
        case 'prescriptions':
          navigation.navigate('Prescriptions');
          break;
        case 'medicine_reminders':
          navigation.navigate('Prescriptions', { highlightReminders: true });
          break;
        case 'family_members':
          navigation.navigate('MainTabs', { initialTab: 'profile' });
          break;
      }
    },
    [navigation],
  );

  const handleSelectService = useCallback(
    (service: ServiceGridItem) => {
      if (service.id.includes('pharmacy')) {
        navigation.navigate('Prescriptions');
        return;
      }
      navigation.navigate('DoctorList', {
        specialty: service.specialtyFilter ?? 'All',
      });
    },
    [navigation],
  );

  const handleSelectDoctor = useCallback(
    (doctorId: string) => {
      navigation.navigate('DoctorDetails', { doctorId });
    },
    [navigation],
  );

  const handleOfferPress = useCallback(
    (offer: OfferStripItem) => {
      if (offer.ctaTarget === 'prescriptions') {
        navigation.navigate('Prescriptions');
      } else {
        navigation.navigate('DoctorList');
      }
    },
    [navigation],
  );

  const handleNotificationPress = useCallback(() => {
    navigation.navigate('Prescriptions', { highlightReminders: true });
  }, [navigation]);

  const handleSettingsPress = useCallback(() => {
    navigation.navigate('Settings');
  }, [navigation]);

  const renderSectionItem = useCallback(
    ({ item, index }: { item: BaseSectionConfig; index: number }) => (
      <SectionRenderer
        section={item}
        index={index}
        scrollY={scrollY}
        onBookDoctorPress={handleBookDoctorPress}
        onSearchPress={handleSearchPress}
        onSelectCategory={handleSelectCategory}
        onQuickActionPress={handleQuickActionPress}
        onSelectService={handleSelectService}
        onSelectDoctor={handleSelectDoctor}
        onOfferPress={handleOfferPress}
      />
    ),
    [
      scrollY,
      handleBookDoctorPress,
      handleSearchPress,
      handleSelectCategory,
      handleQuickActionPress,
      handleSelectService,
      handleSelectDoctor,
      handleOfferPress,
    ],
  );

  const keyExtractor = useCallback((item: BaseSectionConfig) => item.id, []);

  return (
    <View
      testID="home-screen"
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}>
      <HomeHeader
        scrollY={scrollY}
        headerConfig={config.header}
        configVariant={configVariant}
        onSwitchVariant={switchConfigVariant}
        onNotificationPress={handleNotificationPress}
        onSettingsPress={handleSettingsPress}
      />

      <OfflineBanner
        visible={source === 'cache' || source === 'fallback'}
        onRetry={refetchConfig}
      />

      {isLoading ? (
        <HomeSkeleton />
      ) : (
        <Animated.FlatList
          testID="home-sections-list"
          data={visibleSections}
          keyExtractor={keyExtractor}
          renderItem={renderSectionItem}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={false}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={11}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: true },
          )}
          scrollEventThrottle={16}
          refreshControl={
            <RefreshControl
              refreshing={isFetching && !isLoading}
              onRefresh={refetchConfig}
              tintColor={theme.colors.primary}
              colors={[theme.colors.primary]}
            />
          }
          contentContainerStyle={{
            paddingBottom: theme.spacing.xxl,
          }}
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
