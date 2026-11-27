import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { mockServer } from '../api/mock/mockServer';
import { BUNDLED_FALLBACK_CONFIG } from '../config/appConfig';
import {
  DEFAULT_CONFIG_VARIANT,
  DEFAULT_NETWORK_MODE,
} from '../config/environment';
import { ConfigSource } from '../services/configService';
import {
  ConfigVariant,
  LayoutConfig,
  NetworkSimulationMode,
} from '../types/config.types';

export interface AppControlContextValue {
  configVariant: ConfigVariant;
  networkMode: NetworkSimulationMode;
  activeConfig: LayoutConfig;
  configSource: ConfigSource;
  configError?: string;
  setConfigVariant: (variant: ConfigVariant) => void;
  setNetworkMode: (mode: NetworkSimulationMode) => void;
  setResolvedConfig: (
    config: LayoutConfig,
    source: ConfigSource,
    error?: string,
  ) => void;
}

const AppControlContext = createContext<AppControlContextValue>({
  configVariant: DEFAULT_CONFIG_VARIANT,
  networkMode: DEFAULT_NETWORK_MODE,
  activeConfig: BUNDLED_FALLBACK_CONFIG,
  configSource: 'fallback',
  setConfigVariant: () => {},
  setNetworkMode: () => {},
  setResolvedConfig: () => {},
});

export const AppControlProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [configVariant, setConfigVariantState] = useState<ConfigVariant>(
    DEFAULT_CONFIG_VARIANT,
  );
  const [networkMode, setNetworkModeState] = useState<NetworkSimulationMode>(
    DEFAULT_NETWORK_MODE,
  );
  const [activeConfig, setActiveConfig] = useState<LayoutConfig>(
    BUNDLED_FALLBACK_CONFIG,
  );
  const [configSource, setConfigSource] = useState<ConfigSource>('remote');
  const [configError, setConfigError] = useState<string | undefined>(undefined);

  const setConfigVariant = useCallback((variant: ConfigVariant) => {
    mockServer.setConfigVariant(variant);
    setConfigVariantState(variant);
  }, []);

  const setNetworkMode = useCallback((mode: NetworkSimulationMode) => {
    mockServer.setNetworkMode(mode);
    setNetworkModeState(mode);
  }, []);

  const setResolvedConfig = useCallback(
    (config: LayoutConfig, source: ConfigSource, error?: string) => {
      setActiveConfig(config);
      setConfigSource(source);
      setConfigError(error);
    },
    [],
  );

  const value = useMemo<AppControlContextValue>(
    () => ({
      configVariant,
      networkMode,
      activeConfig,
      configSource,
      configError,
      setConfigVariant,
      setNetworkMode,
      setResolvedConfig,
    }),
    [
      configVariant,
      networkMode,
      activeConfig,
      configSource,
      configError,
      setConfigVariant,
      setNetworkMode,
      setResolvedConfig,
    ],
  );

  return (
    <AppControlContext.Provider value={value}>
      {children}
    </AppControlContext.Provider>
  );
};

export function useAppControl(): AppControlContextValue {
  return useContext(AppControlContext);
}
