import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect } from 'react';
import {
  configService,
  ConfigSource,
  ResolvedConfigPayload,
} from '../services/configService';
import { useAppControl } from '../store/AppControlContext';
import { ConfigVariant, LayoutConfig } from '../types/config.types';

export interface UseHomeConfigResult {
  config: LayoutConfig;
  source: ConfigSource;
  errorMessage?: string;
  isLoading: boolean;
  isFetching: boolean;
  refetchConfig: () => Promise<void>;
  switchConfigVariant: (variant: ConfigVariant) => Promise<void>;
}

export function useHomeConfig(): UseHomeConfigResult {
  const queryClient = useQueryClient();
  const {
    configVariant,
    networkMode,
    activeConfig,
    configSource,
    configError,
    setConfigVariant,
    setResolvedConfig,
  } = useAppControl();

  const query = useQuery<ResolvedConfigPayload>({
    queryKey: ['homeConfig', configVariant, networkMode],
    queryFn: () => configService.fetchAndResolveConfig(),
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    if (query.data) {
      setResolvedConfig(
        query.data.config,
        query.data.source,
        query.data.errorMessage,
      );
    }
  }, [query.data, setResolvedConfig]);

  const refetchConfig = useCallback(async () => {
    await query.refetch();
  }, [query]);

  const switchConfigVariant = useCallback(
    async (variant: ConfigVariant) => {
      setConfigVariant(variant);
      await queryClient.invalidateQueries({ queryKey: ['homeConfig'] });
    },
    [queryClient, setConfigVariant],
  );

  return {
    config: query.data?.config ?? activeConfig,
    source: query.data?.source ?? configSource,
    errorMessage: query.data?.errorMessage ?? configError,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    refetchConfig,
    switchConfigVariant,
  };
}
