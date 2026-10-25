import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Language = 'ja' | 'en';

export const LANGUAGES: Language[] = ['ja', 'en'];

const STORAGE_KEY = 'vlog-lang';

/**
 * Document-level metadata per language. Used to keep <html lang>, <title>,
 * and <meta name="description"> in sync with the active language.
 */
const DOCUMENT_META: Record<Language, { lang: string; title: string; description: string }> = {
  ja: {
    lang: 'ja',
    title: 'レンタル！Vlog屋さん｜旅の思い出を、映像に。',
    description:
      '現地スタッフが同行して案内も撮影も。旅行後はプロの編集でVlogを納品。一人旅をもっと自由に、もっと鮮やかに。',
  },
  en: {
    lang: 'en',
    title: 'Rental! Vlog-ya | Turn your travels into film.',
    description:
      'A local guide shoots and edits your trip. From reservation to a finished Vlog, travel freer and more vivid — for solo travelers and visitors alike.',
  },
};

type LanguageContextValue = {
  language: Language;
  /** Switch language; persists to localStorage and updates <html lang>/title/meta. */
  setLanguage: (language: Language) => void;
  /** Toggle between the two supported languages. */
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ja';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'ja' || stored === 'en') return stored;
  } catch {
    /* localStorage may be unavailable (private mode, etc.) — fall through */
  }
  return 'ja';
}

function applyDocumentMeta(language: Language) {
  const meta = DOCUMENT_META[language];
  if (typeof document === 'undefined') return;
  document.documentElement.lang = meta.lang;
  document.title = meta.title;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', meta.description);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  // Keep <html lang>, <title>, and meta description in sync, and persist choice.
  useEffect(() => {
    applyDocumentMeta(language);
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      /* ignore write failures */
    }
  }, [language]);

  const setLanguage = useCallback((next: Language) => setLanguageState(next), []);
  const toggleLanguage = useCallback(
    () => setLanguageState((current) => (current === 'ja' ? 'en' : 'ja')),
    [],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, toggleLanguage }),
    [language, setLanguage, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/**
 * Access the active language and switcher. Must be used within a
 * <LanguageProvider>.
 */
export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

/**
 * Resolve a localized value that may be provided as either a plain string
 * (same in all languages) or a { ja, en } record. Falls back to the other
 * language if the active one is missing, then to the raw value.
 */
export type LocaleRecord = { ja?: string; en?: string };
export type Localized<T = string> = T | LocaleRecord;

export function resolveLocalized<T = string>(value: Localized<T> | undefined, language: Language): T | string | undefined {
  if (value == null) return undefined;
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    const record = value as LocaleRecord;
    return record[language] ?? record[language === 'ja' ? 'en' : 'ja'] ?? undefined;
  }
  return value as T;
}

export function resolveLocalizedArray(values: Localized<string>[] | undefined, language: Language): string[] {
  if (!values) return [];
  return values.map((value) => {
    const resolved = resolveLocalized(value, language);
    return typeof resolved === 'string' ? resolved : '';
  });
}
