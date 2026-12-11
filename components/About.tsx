'use client';

import Image from 'next/image';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { BUSINESS } from '@/lib/translations';
import { useLanguage } from './LanguageProvider';
import MotionReveal from './MotionReveal';
import { GlassSpecularCard, SculpturalOrb } from './LuxuryDecor';

export default function About() {
  const { locale, dir, copy } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#111111] py-20 lg:py-32"
    >
      {/* Ambient architectural champagne glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_55%_at_80%_45%,rgba(198,164,106,0.08),transparent_70%)]"
      />

      <SculpturalOrb
        size="md"
        reverse
        className="absolute end-12 top-16 hidden opacity-65 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column with Layered Glass Frame */}
          <MotionReveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -start-4 inset-0 border border-[#C6A46A]/32"
              />
              <GlassSpecularCard className="border border-[#C6A46A]/22 bg-white/[0.03] p-2.5 backdrop-blur-md">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden border border-white/10 bg-[#151515]">
                  <Image
                    src="/images/raziyeh-about.webp"
                    alt={copy.about.portraitAlt}
                    fill
                    sizes="(min-width: 1024px) 40vw, (max-width: 640px) 92vw, 448px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-[50%_18%]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(150deg,rgba(255,255,255,0.09)_0%,transparent_35%,rgba(9,9,9,0.28)_100%)]"
                  />
                </div>
              </GlassSpecularCard>
            </div>
          </MotionReveal>

          {/* Narrative Column */}
          <MotionReveal delay={0.12} className="lg:col-span-7">
            <div className="flex items-center gap-3 text-xs text-[#C6A46A]">
              <span aria-hidden="true" className="h-px w-8 bg-[#C6A46A]" />
              <span>{copy.about.index}</span>
              <span aria-hidden="true" className="text-[#C6A46A]/45">
                ·
              </span>
              <span
                dir="ltr"
                className="font-[family-name:var(--font-cormorant)] tracking-[0.24em]"
              >
                {copy.about.eyebrow}
              </span>
            </div>

            <h2
              id="about-heading"
              className={`mt-5 text-balance text-3xl font-light leading-tight text-[#FFFFFF] sm:text-4xl ${
                locale === 'en'
                  ? 'font-[family-name:var(--font-cormorant)] lg:text-5xl'
                  : 'lg:text-[2.65rem]'
              }`}
            >
              {copy.about.heading}
            </h2>

            {/* Selective Translucent Glass Quote Panel */}
            <div className="luxury-glass mt-7 px-6 py-5 sm:px-7 sm:py-6">
              <p
                className={`text-lg font-normal leading-relaxed text-[#E8DED0] sm:text-xl ${
                  locale === 'en'
                    ? 'font-[family-name:var(--font-cormorant)] italic text-2xl text-[#F7F3ED]'
                    : 'text-[#C6A46A]'
                }`}
              >
                {locale === 'fa' ? `«${copy.about.quote}»` : `“${copy.about.quote}”`}
              </p>
            </div>

            <div className="mt-7 space-y-5 text-sm font-light leading-[2.05] text-[#E8DED0]/85 sm:text-base">
              {copy.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Clean unboxed editorial details */}
            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-[#E8DED0]/55">
                  {copy.about.details.specialtyLabel}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#FFFFFF]">
                  {copy.about.details.specialtyValue}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#E8DED0]/55">
                  {copy.about.details.locationLabel}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#FFFFFF]">
                  {copy.about.details.locationValue}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#E8DED0]/55">
                  {copy.about.details.bookingLabel}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#FFFFFF]">
                  <a
                    href={BUSINESS.phoneHref}
                    dir="ltr"
                    className="inline-block tabular-nums transition-colors hover:text-[#C6A46A]"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-10">
              <a
                href={BUSINESS.instagramDmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] items-center gap-2 border-b border-[#C6A46A] pb-1.5 text-sm font-medium text-[#F7F3ED] transition-colors hover:text-[#C6A46A]"
              >
                <span>{copy.about.cta}</span>
                <ArrowIcon className="h-4 w-4 text-[#C6A46A] transition-transform duration-200 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
