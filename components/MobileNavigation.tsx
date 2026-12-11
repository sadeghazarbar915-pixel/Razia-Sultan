'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Instagram,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { BUSINESS } from '@/lib/translations';
import { useLanguage } from './LanguageProvider';
import LanguageSwitcher from './LanguageSwitcher';

interface MobileNavigationProps {
  isOpen: boolean;
  activeSection: string;
  onClose: () => void;
}

export default function MobileNavigation({
  isOpen,
  activeSection,
  onClose,
}: MobileNavigationProps) {
  const prefersReducedMotion = useReducedMotion();
  const { locale, dir, copy } = useLanguage();
  const isRtl = dir === 'rtl';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const slideOffset = isRtl ? '100%' : '-100%';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={copy.header.mobileNavAriaLabel}
        >
          <motion.button
            type="button"
            aria-label={copy.header.closeMenuAria}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { x: slideOffset }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: slideOffset }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed inset-y-0 ${
              isRtl ? 'right-0 border-l' : 'left-0 border-r'
            } flex w-full max-w-sm flex-col justify-between border-[#C6A46A]/25 bg-[#090909]/95 px-6 py-6 shadow-2xl backdrop-blur-xl`}
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <a
                  href="#home"
                  onClick={onClose}
                  dir="ltr"
                  className="font-[family-name:var(--font-cormorant)] text-lg font-medium tracking-[0.2em] text-[#F7F3ED] whitespace-nowrap shrink-0"
                >
                  {BUSINESS.brandName}
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={copy.header.closeMenuAria}
                  className="flex h-11 w-11 items-center justify-center border border-white/15 bg-white/[0.03] text-[#F7F3ED] transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Language Switcher inside Mobile Menu */}
              <div className="mt-5 flex items-center justify-between border-b border-white/[0.07] pb-5">
                <span className="text-xs text-[#E8DED0]/65">
                  {locale === 'fa' ? 'زبان وب‌سایت' : 'Language'}
                </span>
                <LanguageSwitcher compact />
              </div>

              <nav
                aria-label={copy.header.mobileNavAriaLabel}
                className="mt-4 flex flex-col"
              >
                {copy.header.allSectionLinks.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center justify-between border-b border-white/[0.07] py-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'text-[#C6A46A]'
                          : 'text-[#F7F3ED]/90 hover:text-[#C6A46A]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        dir="ltr"
                        className="font-[family-name:var(--font-cormorant)] text-sm tracking-widest text-[#C6A46A]/65 tabular-nums"
                      >
                        0{idx + 1}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
              <a
                href={BUSINESS.instagramDmUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="luxury-gold-btn flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#090909] whitespace-nowrap"
              >
                <span>{copy.header.mobileBookCta}</span>
                <ArrowIcon className="h-4 w-4 shrink-0" />
              </a>

              <div className="grid grid-cols-3 gap-2">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 border border-white/15 bg-white/[0.02] px-2 text-xs text-[#E8DED0] transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>{copy.header.quickCall}</span>
                </a>
                <a
                  href={BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-1.5 border border-white/15 bg-white/[0.02] px-2 text-xs text-[#E8DED0] transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A]"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{copy.header.quickWhatsapp}</span>
                </a>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-1.5 border border-white/15 bg-white/[0.02] px-2 text-xs text-[#E8DED0] transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A]"
                >
                  <Instagram className="h-3.5 w-3.5 shrink-0" />
                  <span>{copy.header.quickInstagram}</span>
                </a>
              </div>

              <p className="text-center text-xs text-[#E8DED0]/60">
                {copy.brand.locationFull}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
