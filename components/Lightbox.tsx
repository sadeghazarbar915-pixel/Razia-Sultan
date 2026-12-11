'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  BUSINESS,
  formatCounter,
  type LocalizedPortfolioItem,
} from '@/lib/translations';
import { useLanguage } from './LanguageProvider';

interface LightboxProps {
  items: LocalizedPortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const { locale, dir, copy } = useLanguage();
  const isRtl = dir === 'rtl';
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        if (isRtl) onNext();
        else onPrev();
      } else if (event.key === 'ArrowRight') {
        if (isRtl) onPrev();
        else onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isRtl, onClose, onNext, onPrev]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) > 48) {
      if (isRtl) {
        if (delta > 0) onNext();
        else onPrev();
      } else {
        if (delta < 0) onNext();
        else onPrev();
      }
    }
  };

  const PrevChevron = isRtl ? ChevronRight : ChevronLeft;
  const NextChevron = isRtl ? ChevronLeft : ChevronRight;

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${copy.portfolio.lightbox.dialogAriaPrefix}: ${activeItem.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#090909]/95 backdrop-blur-xl"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Glass Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#090909]/60 px-4 py-4 backdrop-blur-md sm:px-8">
            <div className="flex min-w-0 items-center gap-3 text-xs text-[#E8DED0]/80 sm:text-sm">
              <span className="shrink-0 font-medium text-[#C6A46A] tabular-nums">
                {formatCounter(activeIndex + 1, locale)} /{' '}
                {formatCounter(items.length, locale)}
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="truncate font-medium text-[#FFFFFF]">
                {activeItem.title}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={copy.portfolio.lightbox.closeAria}
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-white/[0.04] text-[#F7F3ED] transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center Media Stage */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-4 sm:px-16 sm:py-6"
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            {/* Previous Button (logical start side) */}
            <button
              type="button"
              onClick={onPrev}
              aria-label={copy.portfolio.lightbox.prevAria}
              className="luxury-glass-subtle absolute start-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center text-[#F7F3ED] transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] sm:flex sm:start-6"
            >
              <PrevChevron className="h-5 w-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full max-h-[72vh] w-full max-w-4xl items-center justify-center"
            >
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                priority
                sizes="(max-width: 768px) 95vw, 80vw"
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto max-w-full border border-[#C6A46A]/25 object-contain shadow-2xl"
              />
            </motion.div>

            {/* Next Button (logical end side) */}
            <button
              type="button"
              onClick={onNext}
              aria-label={copy.portfolio.lightbox.nextAria}
              className="luxury-glass-subtle absolute end-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center text-[#F7F3ED] transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] sm:flex sm:end-6"
            >
              <NextChevron className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Caption & Controls */}
          <div className="border-t border-white/10 bg-[#090909]/70 px-4 py-4 backdrop-blur-md sm:px-8">
            <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#FFFFFF]">
                  {activeItem.title}
                </p>
                <p className="mt-0.5 text-xs text-[#E8DED0]/65">
                  {activeItem.subtitle} · {copy.brand.displayName}
                </p>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2 sm:hidden">
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label={copy.portfolio.lightbox.prevAria}
                    className="flex h-11 w-11 items-center justify-center border border-white/15 bg-white/[0.04] text-[#F7F3ED] hover:border-[#C6A46A] hover:text-[#C6A46A]"
                  >
                    <PrevChevron className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label={copy.portfolio.lightbox.nextAria}
                    className="flex h-11 w-11 items-center justify-center border border-white/15 bg-white/[0.04] text-[#F7F3ED] hover:border-[#C6A46A] hover:text-[#C6A46A]"
                  >
                    <NextChevron className="h-5 w-5" />
                  </button>
                </div>

                <a
                  href={BUSINESS.instagramDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="luxury-gold-btn inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#090909] whitespace-nowrap shrink-0"
                >
                  <span>{copy.portfolio.lightbox.consultCta}</span>
                  <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
