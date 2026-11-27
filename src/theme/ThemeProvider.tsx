import React, { createContext, useContext, useMemo } from 'react';
import { RemoteThemeConfig } from '../types/config.types';
import { DEFAULT_REMOTE_THEME } from './colors';
import { AppTheme, createAppTheme, defaultAppTheme } from './theme';

const ThemeContext = createContext<AppTheme>(defaultAppTheme);

export interface ThemeProviderProps {
  remoteTheme?: RemoteThemeConfig;
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  remoteTheme = DEFAULT_REMOTE_THEME,
  children,
}) => {
  const theme = useMemo(() => createAppTheme(remoteTheme), [remoteTheme]);

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};

export function useAppTheme(): AppTheme {
  return useContext(ThemeContext);
}
