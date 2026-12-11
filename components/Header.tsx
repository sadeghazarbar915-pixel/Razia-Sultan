'use client';

import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { BUSINESS } from '@/lib/translations';
import { useLanguage } from './LanguageProvider';
import LanguageSwitcher from './LanguageSwitcher';
import MobileNavigation from './MobileNavigation';

export default function Header() {
  const { copy } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'portfolio', 'instagram', 'booking'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#C6A46A]/22 bg-[#090909]/82 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-[#090909]/88 via-[#090909]/45 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:gap-8 lg:px-10">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            dir="ltr"
            aria-label={`${BUSINESS.brandName} — ${copy.brand.displayName}`}
            className="font-[family-name:var(--font-cormorant)] text-base font-medium tracking-[0.2em] text-[#F7F3ED] transition-colors hover:text-[#C6A46A] whitespace-nowrap shrink-0 sm:text-xl sm:tracking-[0.22em]"
          >
            {BUSINESS.brandName}
          </a>

          {/* Zone 2: Primary Navigation (5 concise single-line links) */}
          <nav
            aria-label={copy.header.navAriaLabel}
            className="hidden items-center gap-7 lg:flex"
          >
            {copy.header.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-2 text-sm font-normal transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#C6A46A]'
                      : 'text-[#F7F3ED]/80 hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px bg-[#C6A46A] transition-transform duration-200 origin-center ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Primary Action / Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0 sm:gap-3">
            <LanguageSwitcher compact />

            <a
              href="#booking"
              className="hidden min-h-[40px] items-center justify-center border border-[#C6A46A]/65 bg-[#C6A46A]/12 px-5 py-2 text-xs font-medium text-[#F7F3ED] backdrop-blur-md transition-all duration-200 hover:bg-[#C6A46A] hover:text-[#090909] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] whitespace-nowrap shrink-0 lg:inline-flex"
            >
              {copy.header.bookCta}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={copy.header.openMenuAria}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.03] text-[#F7F3ED] transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileMenuOpen}
        activeSection={activeSection}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
