'use client';

import { useLanguage } from './LanguageProvider';

interface LanguageSwitcherProps {
  compact?: boolean;
  onSelect?: () => void;
}

export default function LanguageSwitcher({
  compact = false,
  onSelect,
}: LanguageSwitcherProps) {
  const { locale, copy, setLocale } = useLanguage();

  const handleSwitch = (next: 'fa' | 'en') => {
    setLocale(next);
    onSelect?.();
  };

  return (
    <div
      role="group"
      aria-label={copy.header.languageSwitcherAria}
      dir="ltr"
      className={`inline-flex items-center border border-[#C6A46A]/30 bg-[#151515]/75 backdrop-blur-md whitespace-nowrap shrink-0 ${
        compact ? 'h-9 px-1' : 'h-10 px-1.5'
      }`}
    >
      <button
        type="button"
        onClick={() => handleSwitch('fa')}
        aria-pressed={locale === 'fa'}
        lang="fa"
        className={`relative px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C6A46A] whitespace-nowrap shrink-0 ${
          locale === 'fa'
            ? 'bg-[#C6A46A]/20 text-[#FFFFFF]'
            : 'text-[#E8DED0]/60 hover:text-[#F7F3ED]'
        }`}
      >
        فارسی
      </button>

      <span
        aria-hidden="true"
        className="mx-0.5 h-3.5 w-px bg-[#C6A46A]/30"
      />

      <button
        type="button"
        onClick={() => handleSwitch('en')}
        aria-pressed={locale === 'en'}
        lang="en"
        className={`relative px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C6A46A] whitespace-nowrap shrink-0 ${
          locale === 'en'
            ? 'bg-[#C6A46A]/20 text-[#FFFFFF]'
            : 'text-[#E8DED0]/60 hover:text-[#F7F3ED]'
        }`}
      >
        EN
      </button>
    </div>
  );
}
