import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../components/common/Icon';
import { useHomeConfig } from '../hooks/useHomeConfig';
import { useLocalization } from '../localization';
import { BookingScreen } from '../screens/booking/BookingScreen';
import { HomeScreen } from '../screens/home/HomeScreen';
import { PrescriptionsScreen } from '../screens/prescriptions/PrescriptionsScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { useAppTheme } from '../theme/ThemeProvider';
import { TabConfig, TabScreenType } from '../types/config.types';
import { MainTabParamList } from './navigationTypes';

const Tab = createBottomTabNavigator<MainTabParamList>();

const SCREEN_COMPONENTS: Record<TabScreenType, React.ComponentType> = {
  home: HomeScreen,
  bookings: BookingScreen,
  prescriptions: PrescriptionsScreen,
  profile: ProfileScreen,
};

export const TabNavigator: React.FC = () => {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const { language, t } = useLocalization();
  const { config } = useHomeConfig();

  const resolveTabLabel = (tab: TabConfig): string => {
    // When using Hindi or Telugu, show localized tab labels; in English, respect the remote config's dynamic label (e.g. "Diwali Care")
    if (language !== 'en') {
      return t.tabs[tab.screen] ?? tab.label;
    }
    return tab.label;
  };

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: 62 + Math.max(insets.bottom, 6),
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 8),
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}>
      {config.tabs.map(tab => {
        const ScreenComponent =
          SCREEN_COMPONENTS[tab.screen] ?? HomeScreen;
        return (
          <Tab.Screen
            key={tab.id}
            name={tab.screen}
            component={ScreenComponent}
            options={{
              tabBarLabel: resolveTabLabel(tab),
              tabBarAccessibilityLabel: resolveTabLabel(tab),
              tabBarIcon: ({ color, size }) => (
                <Icon name={tab.icon} size={size ?? 22} color={color} />
              ),
            }}
          />
        );
      })}
    </Tab.Navigator>
  );
};
