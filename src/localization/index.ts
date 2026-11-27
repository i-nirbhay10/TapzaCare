import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { STORAGE_KEYS } from '../config/environment';
import { storageService } from '../services/storageService';
import en from './en.json';
import hi from './hi.json';
import te from './te.json';

export type SupportedLanguage = 'en' | 'hi' | 'te';

export type TranslationDictionary = typeof en;

const DICTIONARIES: Record<SupportedLanguage, TranslationDictionary> = {
  en,
  hi,
  te,
};

export const LANGUAGE_LABELS: Record<
  SupportedLanguage,
  { native: string; english: string }
> = {
  en: { native: 'English', english: 'English' },
  hi: { native: 'हिन्दी', english: 'Hindi' },
  te: { native: 'తెలుగు', english: 'Telugu' },
};

export interface LocalizationContextValue {
  language: SupportedLanguage;
  t: TranslationDictionary;
  setLanguage: (lang: SupportedLanguage) => Promise<void>;
}

const LocalizationContext = createContext<LocalizationContextValue>({
  language: 'en',
  t: en,
  setLanguage: async () => {},
});

export const LocalizationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<SupportedLanguage>('en');

  useEffect(() => {
    let isMounted = true;
    storageService
      .getItem<SupportedLanguage>(STORAGE_KEYS.USER_LANGUAGE)
      .then(saved => {
        if (
          isMounted &&
          saved &&
          (saved === 'en' || saved === 'hi' || saved === 'te')
        ) {
          setLanguageState(saved);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const setLanguage = useCallback(async (nextLang: SupportedLanguage) => {
    setLanguageState(nextLang);
    await storageService.setItem(STORAGE_KEYS.USER_LANGUAGE, nextLang);
  }, []);

  const value = useMemo<LocalizationContextValue>(
    () => ({
      language,
      t: DICTIONARIES[language] ?? en,
      setLanguage,
    }),
    [language, setLanguage],
  );

  return React.createElement(
    LocalizationContext.Provider,
    { value },
    children,
  );
};

export function useLocalization(): LocalizationContextValue {
  return useContext(LocalizationContext);
}
