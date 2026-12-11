'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownLeft,
  ArrowDownRight,
  ArrowUpLeft,
  ArrowUpRight,
} from 'lucide-react';
import { BUSINESS } from '@/lib/translations';
import { useLanguage } from './LanguageProvider';
import {
  ChampagneRing3D,
  GlassSpecularCard,
  SculpturalOrb,
} from './LuxuryDecor';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { locale, dir, copy } = useLanguage();
  const isRtl = dir === 'rtl';
  const PrimaryArrow = isRtl ? ArrowUpLeft : ArrowUpRight;
  const SecondaryArrow = isRtl ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="home"
      aria-label={copy.hero.sectionAria}
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#090909] pt-20 lg:pt-24"
    >
      {/* Multi-layered editorial studio illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_55%_45%_at_25%_18%,rgba(198,164,106,0.14),transparent_68%),radial-gradient(ellipse_40%_40%_at_78%_30%,rgba(247,243,237,0.05),transparent_70%)]"
      />

      {/* Sculptural 3D floating crystal orbs (desktop atmospheric depth only) */}
      <SculpturalOrb
        size="lg"
        className="absolute -top-6 end-[44%] hidden opacity-70 lg:block"
      />
      <SculpturalOrb
        size="sm"
        reverse
        className="absolute bottom-14 start-[6%] hidden opacity-65 xl:block"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 pb-16 pt-6 sm:px-8 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-12 lg:items-stretch lg:gap-12 lg:px-10 lg:pb-24 lg:pt-10">
        {/* Mobile-only top editorial brand caption */}
        <p
          dir="ltr"
          className="text-center font-[family-name:var(--font-cormorant)] text-xs font-medium tracking-[0.26em] text-[#C6A46A] lg:hidden"
        >
          {BUSINESS.brandName} · {copy.brand.englishTitle}
        </p>

        {/* Portrait Column: Mobile arched cover -> Desktop layered 3D glass & orbital stage */}
        <div className="relative flex items-center justify-center lg:order-2 lg:col-span-6">
          {/* 3D Tilted Champagne Orbital Ring behind portrait (tablet/desktop) */}
          <ChampagneRing3D
            sizeClass="h-[390px] w-[390px] xl:h-[500px] xl:w-[500px]"
            className="absolute -end-10 top-1/2 hidden -translate-y-1/2 opacity-80 lg:block"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.78, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[540px]"
          >
            {/* Outer dimensional hairline frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 rounded-t-[175px] border border-[#C6A46A]/30 lg:inset-0 lg:-bottom-4 lg:-end-4 lg:rounded-none lg:border-[#C6A46A]/38"
            />

            {/* Translucent frosted glass outer architectural mat on desktop */}
            <GlassSpecularCard className="rounded-t-[165px] lg:rounded-none lg:border lg:border-[#C6A46A]/26 lg:bg-white/[0.03] lg:p-2.5 lg:backdrop-blur-md">
              <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-t-[165px] border border-[#C6A46A]/45 bg-[#151515] lg:rounded-none lg:border-white/12">
                <Image
                  src="/images/raziyeh-hero.webp"
                  alt={copy.hero.portraitAlt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 520px, (min-width: 1024px) 45vw, (max-width: 640px) 330px, 390px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-[50%_15%]"
                />

                {/* Soft rim light reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.12)_0%,transparent_28%,transparent_72%,rgba(198,164,106,0.14)_100%)]"
                />

                {/* Measured bottom contrast scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090909] via-[#090909]/40 to-transparent lg:h-40 lg:from-[#090909]/88 lg:via-[#090909]/32"
                />

                {/* Desktop frosted glass Atelier signature plaque */}
                <div className="luxury-glass-subtle absolute inset-x-4 bottom-4 hidden items-center justify-between px-5 py-3.5 lg:flex">
                  <div>
                    <p className="text-sm font-medium text-[#FFFFFF]">
                      {copy.brand.displayName}
                    </p>
                    <p className="mt-0.5 text-xs text-[#E8DED0]/80">
                      {copy.brand.professionalTitle} · {copy.brand.locationShort}
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className="font-[family-name:var(--font-cormorant)] text-xs tracking-[0.22em] text-[#C6A46A]"
                  >
                    {copy.brand.atelierTag}
                  </span>
                </div>
              </div>
            </GlassSpecularCard>

            {/* Floating sculptural glass crystal detail on desktop top corner */}
            <SculpturalOrb
              size="sm"
              className="absolute -start-7 -top-7 hidden lg:block"
            />
          </motion.div>
        </div>

        {/* Typography & Actions Column */}
        <div className="flex flex-col justify-center lg:order-1 lg:col-span-6 lg:py-8">
          <motion.div
            key={locale}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex max-w-xl flex-col items-center text-center lg:mx-0 lg:items-start lg:text-start"
          >
            {/* Desktop editorial brand eyebrow */}
            <div className="hidden items-center gap-4 lg:flex">
              <span aria-hidden="true" className="h-px w-10 bg-[#C6A46A]" />
              <div
                dir="ltr"
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-[0.26em] text-[#C6A46A]"
              >
                <span className="font-[family-name:var(--font-cormorant)] text-sm font-semibold">
                  {BUSINESS.brandName}
                </span>
                <span aria-hidden="true" className="text-[#C6A46A]/50">
                  ·
                </span>
                <span className="font-sans text-[11px] font-medium tracking-[0.18em] text-[#E8DED0]/80">
                  {copy.brand.englishTitle}
                </span>
              </div>
            </div>

            <h1
              className={`text-balance text-3xl font-light text-[#FFFFFF] sm:text-4xl lg:mt-8 ${
                locale === 'en'
                  ? 'font-[family-name:var(--font-cormorant)] leading-[1.12] tracking-[-0.01em] sm:text-5xl lg:text-6xl xl:text-[4.25rem]'
                  : 'leading-[1.32] tracking-tight lg:text-5xl lg:leading-[1.24] xl:text-[3.65rem]'
              }`}
            >
              {copy.hero.headline}
            </h1>

            <p className="mt-4 max-w-md text-pretty text-sm font-light leading-[1.95] text-[#E8DED0]/85 sm:text-base lg:mt-7 lg:max-w-lg xl:text-lg">
              {copy.hero.description}
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center lg:mt-10 lg:justify-start lg:gap-4">
              <a
                href={BUSINESS.instagramDmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-gold-btn group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#090909] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] sm:w-auto whitespace-nowrap shrink-0"
              >
                <span>{copy.hero.primaryCta}</span>
                <PrimaryArrow className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#portfolio"
                className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 border border-white/20 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-[#F7F3ED] backdrop-blur-md transition-all duration-200 hover:border-[#C6A46A]/70 hover:bg-[#C6A46A]/10 hover:text-[#C6A46A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] sm:w-auto whitespace-nowrap shrink-0"
              >
                <span>{copy.hero.secondaryCta}</span>
                <SecondaryArrow className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Quiet unboxed editorial identity & location footer line */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 border-t border-white/10 pt-6 text-xs text-[#E8DED0]/72 lg:mt-14 lg:justify-start">
              <span>{copy.brand.displayName}</span>
              <span aria-hidden="true" className="text-[#C6A46A]/50">
                ·
              </span>
              <span>{copy.brand.locationShort}</span>
              <span aria-hidden="true" className="text-[#C6A46A]/50">
                ·
              </span>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="transition-colors hover:text-[#C6A46A]"
              >
                {BUSINESS.instagramHandle}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
