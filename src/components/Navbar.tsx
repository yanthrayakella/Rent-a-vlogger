import { useEffect, useState } from 'react';
import { Camera, Menu, X } from 'lucide-react';
import { useLang } from '@/i18n/useLang';
import { LanguageToggle } from '@/components/LanguageToggle';

export function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#service', label: t.nav.links.service },
    { href: '#flow', label: t.nav.links.flow },
    { href: '#destinations', label: t.nav.links.destinations },
    { href: '#staff', label: t.nav.links.staff },
    { href: '#pricing', label: t.nav.links.pricing },
    { href: '#faq', label: t.nav.links.faq },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-50/85 backdrop-blur-md shadow-soft border-b border-ink-200/60'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className={`flex items-center gap-2.5 font-display text-lg font-black tracking-tight transition-colors ${
            scrolled ? 'text-ink-900' : 'text-white'
          }`}
        >
          <span
            className={`grid h-9 w-9 place-items-center rounded-xl ${
              scrolled ? 'bg-teal-600 text-white' : 'bg-white/15 text-white backdrop-blur'
            }`}
          >
            <Camera className="h-5 w-5" />
          </span>
          <span>
            {t.nav.brandPre}
            <span className="text-coral-500">{t.nav.brandMark}</span>
            {t.nav.brandPost}
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-ink-600 hover:text-teal-700'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {l.label}
            </a>
          ))}
          <LanguageToggle variant={scrolled ? 'light' : 'dark'} />
          <a
            href="#reserve"
            className="rounded-full bg-coral-500 px-5 py-2.5 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-coral-600 hover:shadow-card"
          >
            {t.nav.reserve}
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle variant={scrolled ? 'light' : 'dark'} />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={t.nav.menu}
            className={`grid h-10 w-10 place-items-center rounded-xl transition-colors ${
              scrolled ? 'text-ink-900 hover:bg-ink-100' : 'text-white hover:bg-white/15'
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${
          open ? 'max-h-[460px]' : 'max-h-0'
        }`}
      >
        <div className="mx-4 mb-4 rounded-2xl bg-white/95 p-4 shadow-card backdrop-blur">
          <nav className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-ink-700 hover:bg-ink-100"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-coral-500 px-4 py-3 text-center font-bold text-white"
            >
              {t.nav.reserve}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
