import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LocalizationProvider } from './src/localization';
import { RootNavigator } from './src/navigation/RootNavigator';
import { AppControlProvider } from './src/store/AppControlContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <LocalizationProvider>
          <AppControlProvider>
            <RootNavigator />
          </AppControlProvider>
        </LocalizationProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

export default App;
