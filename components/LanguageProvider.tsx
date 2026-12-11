'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { TRANSLATIONS, type Locale, type SiteCopy } from '@/lib/translations';

const STORAGE_KEY = 'raziyeh_soltani_locale';

interface LanguageContextValue {
  locale: Locale;
  dir: 'rtl' | 'ltr';
  copy: SiteCopy;
  setLocale: (next: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

interface LanguageProviderProps {
  initialLocale: Locale;
  children: ReactNode;
}

export function LanguageProvider({
  initialLocale,
  children,
}: LanguageProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  // Apply document direction, language, and title whenever locale changes
  useEffect(() => {
    const activeCopy = TRANSLATIONS[locale];
    document.documentElement.lang = locale;
    document.documentElement.dir = activeCopy.dir;
    document.title = activeCopy.seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', activeCopy.seo.description);
    }
  }, [locale]);

  // Restore saved preference on root visit without forcing reload, and sync browser history
  useEffect(() => {
    let rafId: number | null = null;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (initialLocale === 'en') {
        window.localStorage.setItem(STORAGE_KEY, 'en');
      } else if (saved === 'en' && window.location.pathname === '/') {
        rafId = window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          const hash = window.location.hash;
          setLocaleState('en');
          window.history.replaceState({ locale: 'en' }, '', `/en${hash}`);
          window.requestAnimationFrame(() => {
            window.scrollTo({
              top: currentY,
              behavior: 'instant' as ScrollBehavior,
            });
          });
        });
      }
    } catch {
      // Ignore storage access errors in private contexts
    }

    const handlePopState = () => {
      const pathIsEnglish = window.location.pathname.startsWith('/en');
      setLocaleState(pathIsEnglish ? 'en' : 'fa');
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [initialLocale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;

      const currentScrollY = window.scrollY;
      const currentHash = window.location.hash;
      const targetPath = next === 'en' ? `/en${currentHash}` : `/${currentHash}`;

      setLocaleState(next);

      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions
      }

      if (window.location.pathname + window.location.hash !== targetPath) {
        window.history.pushState({ locale: next }, '', targetPath);
      }

      requestAnimationFrame(() => {
        window.scrollTo({
          top: currentScrollY,
          behavior: 'instant' as ScrollBehavior,
        });
      });
    },
    [locale]
  );

  const value = useMemo<LanguageContextValue>(() => {
    const copy = TRANSLATIONS[locale];
    return {
      locale,
      dir: copy.dir,
      copy,
      setLocale,
    };
  }, [locale, setLocale]);

  return (
    <LanguageContext.Provider value={value}>
      <div
        dir={value.dir}
        lang={locale}
        className="min-h-screen bg-[#090909] text-[#F7F3ED]"
      >
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
