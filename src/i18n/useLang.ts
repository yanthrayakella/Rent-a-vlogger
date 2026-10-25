import { useLanguage, type Language } from './LanguageContext';
import { translations, type Translations } from './translations';

/**
 * Convenience hook: returns the active language, a switcher, and the
 * full translations object scoped to the active language.
 *
 * Usage:
 *   const { t, language, toggleLanguage } = useLang();
 *   t.nav.reserve      // string for the active language
 *
 * For data fields that already carry their own { ja, en } pairs (staff
 * bios, specialties, etc.), resolve them with `pick(pair, language)` or
 * the `resolveLocalized` helper from LanguageContext.
 */
export function useLang(): {
  language: Language;
  t: Translations;
  toggleLanguage: () => void;
  setLanguage: (language: Language) => void;
} {
  const { language, setLanguage, toggleLanguage } = useLanguage();
  return { language, t: translations, toggleLanguage, setLanguage };
}

export type { Language };
export { pick } from './translations';
export { resolveLocalized, resolveLocalizedArray, type LocaleRecord, type Localized } from './LanguageContext';
