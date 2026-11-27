import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { StatusBar } from 'react-native';
import { BookingScreen } from '../screens/booking/BookingScreen';
import { BookingSuccessScreen } from '../screens/booking/BookingSuccessScreen';
import { DoctorDetailsScreen } from '../screens/booking/DoctorDetailsScreen';
import { DoctorListScreen } from '../screens/booking/DoctorListScreen';
import { PrescriptionDetailsScreen } from '../screens/prescriptions/PrescriptionDetailsScreen';
import { PrescriptionsScreen } from '../screens/prescriptions/PrescriptionsScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { useAppControl } from '../store/AppControlContext';
import { ThemeProvider } from '../theme/ThemeProvider';
import { RootStackParamList } from './navigationTypes';
import { TabNavigator } from './TabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const { activeConfig } = useAppControl();

  return (
    <ThemeProvider remoteTheme={activeConfig.theme}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={activeConfig.theme.surface}
      />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="MainTabs"
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
          }}>
          <Stack.Screen name="MainTabs" component={TabNavigator} />
          <Stack.Screen name="DoctorList" component={DoctorListScreen} />
          <Stack.Screen
            name="DoctorDetails"
            component={DoctorDetailsScreen}
          />
          <Stack.Screen name="Booking" component={BookingScreen} />
          <Stack.Screen
            name="BookingSuccess"
            component={BookingSuccessScreen}
          />
          <Stack.Screen
            name="Prescriptions"
            component={PrescriptionsScreen}
          />
          <Stack.Screen
            name="PrescriptionDetails"
            component={PrescriptionDetailsScreen}
          />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
};
