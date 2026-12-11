'use client';

import Image from 'next/image';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import MotionReveal from './MotionReveal';
import { ChampagneRing3D, SculpturalOrb } from './LuxuryDecor';

export default function Services() {
  const { locale, dir, copy } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#F7F3ED] py-20 text-[#090909] lg:py-32"
    >
      {/* Soft warm champagne sunlight sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_18%_20%,rgba(198,164,106,0.16),transparent_65%),radial-gradient(ellipse_40%_40%_at_85%_80%,rgba(232,222,208,0.65),transparent_70%)]"
      />

      <SculpturalOrb
        variant="ivory"
        size="lg"
        className="absolute -bottom-8 start-10 hidden opacity-70 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Editorial Section Header */}
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#090909]/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 text-xs text-[#91713B]">
              <span aria-hidden="true" className="h-px w-8 bg-[#C6A46A]" />
              <span>{copy.services.index}</span>
              <span aria-hidden="true" className="text-[#C6A46A]/60">
                ·
              </span>
              <span
                dir="ltr"
                className="font-[family-name:var(--font-cormorant)] font-semibold tracking-[0.24em]"
              >
                {copy.services.eyebrow}
              </span>
            </div>
            <h2
              id="services-heading"
              className={`mt-4 text-balance text-3xl font-light text-[#090909] sm:text-4xl ${
                locale === 'en'
                  ? 'font-[family-name:var(--font-cormorant)] lg:text-5xl'
                  : 'lg:text-[2.65rem]'
              }`}
            >
              {copy.services.heading}
            </h2>
          </div>

          <p className="max-w-md text-sm font-normal leading-[1.95] text-[#090909]/70 sm:text-base">
            {copy.services.intro}
          </p>
        </MotionReveal>

        {/* Extensible Frosted-Ivory Glass Service Presentation */}
        <div className="mt-12 space-y-16 lg:mt-16">
          {copy.services.items.map((service) => (
            <div
              key={service.id}
              className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14"
            >
              {/* Frosted Crystal Content Panel */}
              <MotionReveal className="luxury-glass-ivory flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-14">
                <div>
                  <div className="flex items-center justify-between border-b border-[#C6A46A]/25 pb-6">
                    <span className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[#91713B]">
                      {service.index}
                    </span>
                    <span
                      dir="ltr"
                      className="font-[family-name:var(--font-cormorant)] text-xs font-semibold tracking-[0.24em] text-[#090909]/55"
                    >
                      {service.eyebrow}
                    </span>
                  </div>

                  <h3
                    className={`mt-8 text-balance text-2xl font-medium text-[#090909] sm:text-3xl ${
                      locale === 'en'
                        ? 'font-[family-name:var(--font-cormorant)] sm:text-4xl'
                        : ''
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p className="mt-5 text-sm font-normal leading-[2.05] text-[#090909]/75 sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-8 space-y-4 border-t border-[#C6A46A]/22 pt-8">
                    {service.pillars.map((pillar) => (
                      <li
                        key={pillar}
                        className="flex items-start gap-3.5 text-sm leading-relaxed text-[#090909]/85 sm:text-[15px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-5 shrink-0 bg-[#C6A46A]"
                        />
                        <span>{pillar}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#C6A46A]/22 pt-8">
                  <a
                    href={service.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#090909] px-7 py-3.5 text-sm font-medium text-[#F7F3ED] shadow-[0_14px_30px_-14px_rgba(9,9,9,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1a1a1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] whitespace-nowrap shrink-0"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowIcon className="h-4 w-4 text-[#C6A46A] transition-transform duration-200 group-hover:-translate-y-0.5" />
                  </a>

                  <span className="text-xs text-[#090909]/58">
                    {copy.services.consultationNote}
                  </span>
                </div>
              </MotionReveal>

              {/* Editorial Photography Column with Subtle 3D Ring Framing */}
              <MotionReveal delay={0.12} className="relative lg:col-span-5">
                <ChampagneRing3D
                  tone="light"
                  sizeClass="h-[340px] w-[340px]"
                  className="absolute -end-12 -top-10 hidden opacity-75 lg:block"
                />
                <div className="relative h-full min-h-[400px] w-full border border-[#C6A46A]/32 bg-white/55 p-2.5 backdrop-blur-sm lg:min-h-full">
                  <div className="relative h-full min-h-[380px] w-full overflow-hidden bg-[#E8DED0]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 38vw, 94vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-[50%_18%] transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </MotionReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
