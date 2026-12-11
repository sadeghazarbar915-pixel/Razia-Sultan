'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpLeft, ArrowUpRight, Send } from 'lucide-react';
import { BUSINESS } from '@/lib/translations';
import { useLanguage } from './LanguageProvider';

export default function FloatingBookingCTA() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { dir, copy } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 520);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 end-4 z-30 sm:bottom-6 sm:end-6"
        >
          <a
            href={BUSINESS.instagramDmUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.floatingCta.ariaLabel}
            className="luxury-glass-subtle group inline-flex h-11 items-center gap-2 border-[#C6A46A]/55 px-4 text-xs font-medium text-[#F7F3ED] shadow-lg transition-colors hover:bg-[#C6A46A] hover:text-[#090909] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] whitespace-nowrap"
          >
            <Send className="h-3.5 w-3.5 shrink-0 text-[#C6A46A] transition-colors group-hover:text-[#090909]" />
            <span>{copy.floatingCta.label}</span>
            <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
