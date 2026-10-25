import { useLanguage } from '@/i18n/LanguageContext';

/**
 * Compact JA/EN switch. Renders as a pill segmented control so it reads
 * cleanly in both the transparent (hero) and solid (scrolled) navbar
 * states. Visible wherever the navbar renders — home, marketplace, and
 * staff detail pages.
 */
export function LanguageToggle({
  /** When true, adapt colors for the dark/transparent navbar. */
  variant = 'light',
}: {
  variant?: 'light' | 'dark';
}) {
  const { language, setLanguage } = useLanguage();

  const baseButton =
    'px-2.5 py-1 text-xs font-bold rounded-full transition-colors';
  const active = 'bg-coral-500 text-white';
  const inactive =
    variant === 'dark'
      ? 'text-white/80 hover:text-white'
      : 'text-ink-600 hover:text-ink-900';

  return (
    <div
      role="group"
      aria-label="Language switch"
      className={`flex items-center gap-0.5 rounded-full p-0.5 ring-1 ${
        variant === 'dark' ? 'bg-white/10 ring-white/20' : 'bg-ink-100 ring-ink-200'
      }`}
    >
      <button
        type="button"
        onClick={() => setLanguage('ja')}
        aria-pressed={language === 'ja'}
        className={`${baseButton} ${language === 'ja' ? active : inactive}`}
      >
        JA
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`${baseButton} ${language === 'en' ? active : inactive}`}
      >
        EN
      </button>
    </div>
  );
}
