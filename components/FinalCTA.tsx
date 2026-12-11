'use client';

import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { BUSINESS } from '@/lib/translations';
import { useLanguage } from './LanguageProvider';
import MotionReveal from './MotionReveal';
import {
  ChampagneRing3D,
  EditorialDiamondRule,
  SculpturalOrb,
} from './LuxuryDecor';

export default function FinalCTA() {
  const { locale, dir, copy } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#111111] py-24 lg:py-36"
    >
      {/* Delicate ambient studio illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_50%,rgba(198,164,106,0.16),transparent_70%)]"
      />

      {/* Centered 3D orbital halo & sculptural crystal spheres (desktop/tablet) */}
      <ChampagneRing3D
        sizeClass="h-[460px] w-[460px] lg:h-[580px] lg:w-[580px]"
        className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 opacity-55 sm:block"
      />
      <SculpturalOrb
        size="sm"
        className="absolute start-[14%] top-16 hidden opacity-65 lg:block"
      />
      <SculpturalOrb
        size="md"
        reverse
        className="absolute bottom-14 end-[12%] hidden opacity-55 lg:block"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <MotionReveal>
          <p
            dir="ltr"
            className="font-[family-name:var(--font-cormorant)] text-xs font-medium tracking-[0.34em] text-[#C6A46A]"
          >
            {BUSINESS.brandName}
          </p>

          <h2
            id="final-cta-heading"
            className={`mx-auto mt-6 max-w-2xl text-balance text-3xl font-light text-[#FFFFFF] sm:text-4xl ${
              locale === 'en'
                ? 'font-[family-name:var(--font-cormorant)] leading-[1.18] sm:text-5xl lg:text-6xl'
                : 'leading-[1.35] lg:text-5xl'
            }`}
          >
            {copy.finalCta.heading}
          </h2>

          <EditorialDiamondRule className="mt-8" />

          <div className="mt-10 flex justify-center">
            <a
              href={BUSINESS.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="luxury-gold-btn group inline-flex min-h-[52px] items-center justify-center gap-2.5 px-9 py-4 text-sm font-semibold text-[#090909] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] whitespace-nowrap"
            >
              <span>{copy.finalCta.cta}</span>
              <ArrowIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
