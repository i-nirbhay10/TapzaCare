import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { AppButton } from '../../components/common/AppButton';
import { AppHeader } from '../../components/common/AppHeader';
import { AppText } from '../../components/common/AppText';
import { Icon } from '../../components/common/Icon';
import { useHomeConfig } from '../../hooks/useHomeConfig';
import {
  LANGUAGE_LABELS,
  SupportedLanguage,
  useLocalization,
} from '../../localization';
import { useAppControl } from '../../store/AppControlContext';
import { useAppTheme } from '../../theme/ThemeProvider';
import {
  ConfigVariant,
  NetworkSimulationMode,
} from '../../types/config.types';
import { RootStackParamList } from '../../types/navigation.types';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useAppTheme();
  const queryClient = useQueryClient();
  const { language, setLanguage, t } = useLocalization();
  const { configVariant, networkMode, setNetworkMode } = useAppControl();
  const {
    config,
    source,
    isFetching,
    refetchConfig,
    switchConfigVariant,
  } = useHomeConfig();

  const handleSelectThemeVariant = async (variant: ConfigVariant) => {
    await switchConfigVariant(variant);
  };

  const handleSelectNetworkMode = async (mode: NetworkSimulationMode) => {
    setNetworkMode(mode);
    await queryClient.invalidateQueries();
  };

  const handleSelectLanguage = async (lang: SupportedLanguage) => {
    await setLanguage(lang);
  };

  return (
    <View
      testID="settings-screen"
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}>
      <AppHeader
        title={t.settings.screenTitle}
        subtitle={t.settings.subtitle}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.lg,
          paddingBottom: theme.spacing.xxxl,
        }}>
        {/* 1. Remote LayoutConfig Variant Switcher (Normal vs Diwali) */}
        <View
          style={[
            styles.card,
            theme.shadows.sm,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.lg,
              borderColor: theme.colors.border,
              padding: theme.spacing.md,
            },
          ]}>
          <View style={styles.sectionHeader}>
            <Icon name="sparkles" size={20} color={theme.colors.primary} />
            <AppText
              variant="h2"
              style={{ marginLeft: theme.spacing.xs }}>
              {t.settings.themeSection}
            </AppText>
          </View>

          <View
            style={{
              marginTop: theme.spacing.md,
              gap: theme.spacing.sm,
            }}>
            {(
              [
                {
                  id: 'normal' as ConfigVariant,
                  title: t.settings.normalDay,
                  desc: t.settings.normalDayDesc,
                  swatch: '#0F766E',
                },
                {
                  id: 'diwali' as ConfigVariant,
                  title: t.settings.diwaliFestival,
                  desc: t.settings.diwaliFestivalDesc,
                  swatch: '#B45309',
                },
              ] as const
            ).map(option => {
              const isSelected = configVariant === option.id;
              return (
                <Pressable
                  key={option.id}
                  testID={`config-variant-${option.id}`}
                  onPress={() => handleSelectThemeVariant(option.id)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: isSelected }}
                  style={[
                    styles.optionCard,
                    {
                      minHeight: theme.dimensions.minTouchTarget,
                      borderRadius: theme.borderRadius.md,
                      backgroundColor: isSelected
                        ? theme.colors.surfaceSubtle
                        : theme.colors.background,
                      borderColor: isSelected
                        ? theme.colors.primary
                        : theme.colors.border,
                      padding: theme.spacing.md,
                    },
                  ]}>
                  <View
                    style={[
                      styles.colorSwatch,
                      {
                        backgroundColor: option.swatch,
                        borderRadius: theme.borderRadius.pill,
                        marginRight: theme.spacing.sm,
                      },
                    ]}
                  />
                  <View style={{ flex: 1 }}>
                    <AppText variant="h3">{option.title}</AppText>
                    <AppText
                      variant="bodySmall"
                      color="textSecondary"
                      style={{ marginTop: 2 }}>
                      {option.desc}
                    </AppText>
                  </View>
                  {isSelected ? (
                    <Icon
                      name="check"
                      size={22}
                      color={theme.colors.primary}
                    />
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* 2. Mock Network Simulation Controls */}
        <View
          style={[
            styles.card,
            theme.shadows.sm,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.lg,
              borderColor: theme.colors.border,
              padding: theme.spacing.md,
            },
          ]}>
          <View style={styles.sectionHeader}>
            <Icon name="refresh" size={20} color={theme.colors.primary} />
            <AppText
              variant="h2"
              style={{ marginLeft: theme.spacing.xs }}>
              {t.settings.networkSection}
            </AppText>
          </View>

          <View
            style={[
              styles.segmentedRow,
              {
                marginTop: theme.spacing.md,
                gap: theme.spacing.xs,
              },
            ]}>
            {(
              [
                {
                  mode: 'normal' as NetworkSimulationMode,
                  label: t.settings.networkNormal,
                },
                {
                  mode: 'slow' as NetworkSimulationMode,
                  label: t.settings.networkSlow,
                },
                {
                  mode: 'failure' as NetworkSimulationMode,
                  label: t.settings.networkFailure,
                },
              ] as const
            ).map(item => {
              const isSelected = networkMode === item.mode;
              const activeBg =
                item.mode === 'failure' && isSelected
                  ? theme.colors.error
                  : isSelected
                    ? theme.colors.primary
                    : theme.colors.surfaceSubtle;

              return (
                <Pressable
                  key={item.mode}
                  testID={`network-mode-${item.mode}`}
                  onPress={() => handleSelectNetworkMode(item.mode)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: isSelected }}
                  style={[
                    styles.segmentButton,
                    {
                      minHeight: theme.dimensions.minTouchTarget,
                      borderRadius: theme.borderRadius.md,
                      backgroundColor: activeBg,
                      borderColor: isSelected
                        ? activeBg
                        : theme.colors.border,
                      paddingHorizontal: theme.spacing.sm,
                      paddingVertical: theme.spacing.xs,
                    },
                  ]}>
                  <AppText
                    variant="label"
                    color={isSelected ? 'textInverse' : 'textPrimary'}
                    align="center">
                    {item.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* 3. Language / Localization Switcher */}
        <View
          style={[
            styles.card,
            theme.shadows.sm,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.lg,
              borderColor: theme.colors.border,
              padding: theme.spacing.md,
            },
          ]}>
          <View style={styles.sectionHeader}>
            <Icon name="user" size={20} color={theme.colors.primary} />
            <AppText
              variant="h2"
              style={{ marginLeft: theme.spacing.xs }}>
              {t.settings.languageSection}
            </AppText>
          </View>

          <View
            style={[
              styles.segmentedRow,
              {
                marginTop: theme.spacing.md,
                gap: theme.spacing.sm,
              },
            ]}>
            {(['en', 'hi', 'te'] as SupportedLanguage[]).map(lang => {
              const isSelected = language === lang;
              const info = LANGUAGE_LABELS[lang];
              return (
                <Pressable
                  key={lang}
                  testID={`language-option-${lang}`}
                  onPress={() => handleSelectLanguage(lang)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: isSelected }}
                  style={[
                    styles.langButton,
                    {
                      minHeight: 56,
                      borderRadius: theme.borderRadius.md,
                      backgroundColor: isSelected
                        ? theme.colors.primary
                        : theme.colors.surfaceSubtle,
                      borderColor: isSelected
                        ? theme.colors.primary
                        : theme.colors.border,
                      padding: theme.spacing.sm,
                    },
                  ]}>
                  <AppText
                    variant="subtitle"
                    color={isSelected ? 'textInverse' : 'textPrimary'}
                    align="center">
                    {info.native}
                  </AppText>
                  <AppText
                    variant="caption"
                    color={isSelected ? 'textInverse' : 'textSecondary'}
                    align="center">
                    {info.english}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* 4. Live Runtime Diagnostics Card */}
        <View
          testID="diagnostics-card"
          style={[
            styles.card,
            theme.shadows.sm,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.borderRadius.lg,
              borderColor: theme.colors.border,
              padding: theme.spacing.md,
            },
          ]}>
          <View style={styles.sectionHeader}>
            <Icon name="shield" size={20} color={theme.colors.primary} />
            <AppText
              variant="h2"
              style={{ marginLeft: theme.spacing.xs }}>
              {t.settings.statusSection}
            </AppText>
          </View>

          <View
            style={[
              styles.diagBox,
              {
                backgroundColor: theme.colors.surfaceSubtle,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.md,
                marginTop: theme.spacing.md,
                gap: theme.spacing.sm,
              },
            ]}>
            <View style={styles.diagRow}>
              <AppText variant="bodySmall" color="textSecondary">
                {t.settings.activeConfigVersion}
              </AppText>
              <AppText
                testID="diag-config-version"
                variant="subtitle"
                color="primary">
                v{config.version}
              </AppText>
            </View>

            <View style={styles.diagRow}>
              <AppText variant="bodySmall" color="textSecondary">
                {t.settings.activeTheme}
              </AppText>
              <AppText
                testID="diag-active-theme"
                variant="subtitle"
                color="textPrimary">
                {theme.isFestival && theme.festivalInfo
                  ? `${theme.festivalInfo.name} (${config.theme.primary})`
                  : `Normal Healthcare (${config.theme.primary})`}
              </AppText>
            </View>

            <View style={styles.diagRow}>
              <AppText variant="bodySmall" color="textSecondary">
                {t.settings.networkStatus}
              </AppText>
              <AppText
                testID="diag-network-status"
                variant="subtitle"
                color={
                  networkMode === 'failure'
                    ? 'error'
                    : networkMode === 'slow'
                      ? 'warning'
                      : 'success'
                }>
                {networkMode.toUpperCase()}
              </AppText>
            </View>

            <View style={styles.diagRow}>
              <AppText variant="bodySmall" color="textSecondary">
                {t.settings.configSource}
              </AppText>
              <AppText
                testID="diag-config-source"
                variant="subtitle"
                color="primary">
                {source.toUpperCase()} ({config.sections.length} sections)
              </AppText>
            </View>
          </View>

          <AppButton
            label={t.settings.refetchConfig}
            onPress={refetchConfig}
            loading={isFetching}
            variant="outline"
            leftIcon="refresh"
            fullWidth
            style={{ marginTop: theme.spacing.md }}
            testID="force-refetch-config-button"
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    borderWidth: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
  },
  colorSwatch: {
    width: 24,
    height: 24,
  },
  segmentedRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  segmentButton: {
    flex: 1,
    minWidth: '30%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  langButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  diagBox: {
    width: '100%',
  },
  diagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
