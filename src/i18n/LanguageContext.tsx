import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { enDictionary } from './locales/en';
import { LANGUAGE_OPTIONS, type SupportedLanguage, type TranslationDictionary } from './types';

const STORAGE_KEY = 'jiya_studio_lang';

const dictionaryCache: Partial<Record<SupportedLanguage, TranslationDictionary>> = {
  en: enDictionary,
};

async function loadDictionary(lang: SupportedLanguage): Promise<TranslationDictionary> {
  const cached = dictionaryCache[lang];
  if (cached) return cached;

  if (lang === 'gu') {
    const mod = await import('./locales/gu');
    dictionaryCache.gu = mod.guDictionary;
    return mod.guDictionary;
  }

  if (lang === 'hi') {
    const mod = await import('./locales/hi');
    dictionaryCache.hi = mod.hiDictionary;
    return mod.hiDictionary;
  }

  return enDictionary;
}

function getStoredLanguage(): SupportedLanguage {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'gu' || saved === 'hi') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private/restricted iframe modes
  }
  return 'en';
}

interface LanguageContextValue {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: TranslationDictionary;
  options: typeof LANGUAGE_OPTIONS;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
  t: enDictionary,
  options: LANGUAGE_OPTIONS,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SupportedLanguage>(() =>
    typeof window !== 'undefined' ? getStoredLanguage() : 'en'
  );
  const [activeDictionary, setActiveDictionary] = useState<TranslationDictionary>(
    () => dictionaryCache[language] ?? enDictionary
  );

  useEffect(() => {
    let cancelled = false;

    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }

    loadDictionary(language).then((dict) => {
      if (cancelled) return;
      setActiveDictionary(dict);
      if (typeof document !== 'undefined') {
        document.title = dict.meta.documentTitle;
      }
    });

    return () => {
      cancelled = true;
    };
  }, [language]);

  const setLanguage = useCallback((nextLang: SupportedLanguage) => {
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: activeDictionary,
      options: LANGUAGE_OPTIONS,
    }),
    [language, setLanguage, activeDictionary]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
