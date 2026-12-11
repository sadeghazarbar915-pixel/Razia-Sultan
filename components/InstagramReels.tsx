'use client';

import { useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  ExternalLink,
  Film,
  Instagram,
  Play,
  X,
} from 'lucide-react';
import { BUSINESS, type LocalizedReelItem } from '@/lib/translations';
import { useLanguage } from './LanguageProvider';
import MotionReveal from './MotionReveal';
import { GlassSpecularCard } from './LuxuryDecor';

function ReelCard({ reel, delay }: { reel: LocalizedReelItem; delay: number }) {
  const [showOfficialEmbed, setShowOfficialEmbed] = useState(false);
  const { locale, dir, copy } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <MotionReveal delay={delay} className="h-full">
      <GlassSpecularCard className="luxury-glass h-full transition-colors duration-300 hover:border-[#C6A46A]/48">
        <article className="flex h-full flex-col justify-between">
          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
            <div className="flex items-center gap-2.5 text-xs text-[#E8DED0]/85">
              <Instagram className="h-4 w-4 text-[#C6A46A]" />
              <span dir="ltr" className="font-medium tracking-wide">
                {BUSINESS.instagramHandle}
              </span>
            </div>
            <span
              dir="ltr"
              className="font-[family-name:var(--font-cormorant)] text-sm tracking-[0.2em] text-[#C6A46A]"
            >
              {copy.reels.reelTagPrefix} {reel.index}
            </span>
          </div>

          {/* Media Preview Stage or On-Demand Official Instagram Embed */}
          {showOfficialEmbed ? (
            <div className="relative flex min-h-[480px] flex-col bg-[#0c0c0c]">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#151515]/90 px-4 py-2.5 text-xs text-[#E8DED0]/80">
                <span>{copy.reels.officialPreviewHeader}</span>
                <button
                  type="button"
                  onClick={() => setShowOfficialEmbed(false)}
                  aria-label={copy.reels.closePreviewAria}
                  className="inline-flex min-h-[34px] items-center gap-1 border border-white/15 px-2.5 text-xs text-[#F7F3ED] transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A]"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>{copy.reels.closePreview}</span>
                </button>
              </div>
              <iframe
                src={reel.embedUrl}
                title={`${copy.reels.officialPreviewHeader} — ${reel.title}`}
                className="h-[460px] w-full border-0 bg-[#151515]"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                loading="lazy"
              />
              <div className="border-t border-white/10 bg-[#090909]/90 px-5 py-3 text-center text-xs text-[#E8DED0]/65">
                {copy.reels.embedFallbackNote}
              </div>
            </div>
          ) : (
            <div className="relative flex flex-1 flex-col justify-between overflow-hidden px-6 py-10 sm:px-8 sm:py-12">
              {/* Subtle ambient radial studio glow — no invented video thumbnail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(198,164,106,0.16),transparent_62%)]"
              />

              <div className="relative flex flex-col items-center text-center">
                {/* Frosted glass Play medallion with subtle orbital gold ring */}
                <div className="relative flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 rounded-full border border-[#C6A46A]/22"
                  />
                  <a
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${copy.reels.watchReelAriaPrefix}: ${reel.title}`}
                    className="luxury-glass-subtle group flex h-20 w-20 items-center justify-center rounded-full border-[#C6A46A]/55 text-[#C6A46A] transition-all duration-300 hover:scale-105 hover:bg-[#C6A46A] hover:text-[#090909] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A]"
                  >
                    <Play className="h-7 w-7 translate-x-[1px] fill-current" />
                  </a>
                </div>

                <p
                  dir="ltr"
                  className="mt-7 font-[family-name:var(--font-cormorant)] text-xs tracking-[0.26em] text-[#C6A46A]/90"
                >
                  INSTAGRAM REEL · {reel.reelCode}
                </p>

                <h3
                  className={`mt-3 text-balance text-xl font-medium text-[#FFFFFF] sm:text-2xl ${
                    locale === 'en'
                      ? 'font-[family-name:var(--font-cormorant)] sm:text-[1.75rem]'
                      : ''
                  }`}
                >
                  {reel.title}
                </h3>

                <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-[#E8DED0]/72">
                  {reel.subtitle}
                </p>
              </div>

              <div className="relative mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="luxury-gold-btn inline-flex min-h-[46px] items-center justify-center gap-2 px-6 py-3 text-xs font-semibold text-[#090909] whitespace-nowrap"
                >
                  <span>{copy.reels.watchOnInstagram}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => setShowOfficialEmbed(true)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-white/18 bg-white/[0.03] px-5 py-3 text-xs font-medium text-[#F7F3ED] backdrop-blur-md transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A] whitespace-nowrap"
                >
                  <Film className="h-3.5 w-3.5 shrink-0" />
                  <span>{copy.reels.loadOfficialPreview}</span>
                </button>
              </div>
            </div>
          )}

          {/* Card Footer Link */}
          <div className="flex items-center justify-between border-t border-white/[0.08] px-6 py-4 text-xs text-[#E8DED0]/68">
            <span>{copy.brand.professionalTitle}</span>
            <a
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#C6A46A] transition-opacity hover:opacity-80"
            >
              <span>{copy.reels.directReelLink}</span>
              <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </article>
      </GlassSpecularCard>
    </MotionReveal>
  );
}

export default function InstagramReels() {
  const { locale, dir, copy } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="instagram"
      aria-labelledby="reels-heading"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#151515] py-20 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_50%,rgba(198,164,106,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 text-xs text-[#C6A46A]">
              <span aria-hidden="true" className="h-px w-8 bg-[#C6A46A]" />
              <span>{copy.reels.index}</span>
              <span aria-hidden="true" className="text-[#C6A46A]/45">
                ·
              </span>
              <span
                dir="ltr"
                className="font-[family-name:var(--font-cormorant)] tracking-[0.24em]"
              >
                {copy.reels.eyebrow}
              </span>
            </div>
            <h2
              id="reels-heading"
              className={`mt-4 text-balance text-3xl font-light text-[#FFFFFF] sm:text-4xl ${
                locale === 'en'
                  ? 'font-[family-name:var(--font-cormorant)] lg:text-5xl'
                  : 'lg:text-[2.65rem]'
              }`}
            >
              {copy.reels.heading}
            </h2>
          </div>

          <p className="max-w-md text-sm font-light leading-[1.95] text-[#E8DED0]/75 sm:text-base">
            {copy.reels.intro}
          </p>
        </MotionReveal>

        {/* Two Separate Official Reel Frosted Glass Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {copy.reels.items.map((reel, idx) => (
            <ReelCard key={reel.id} reel={reel} delay={idx * 0.1} />
          ))}
        </div>

        {/* Instagram Profile CTA */}
        <MotionReveal delay={0.12} className="mt-12 flex justify-center lg:mt-14">
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-glass-subtle group inline-flex min-h-[50px] items-center justify-center gap-3 border-[#C6A46A]/55 px-8 py-3.5 text-sm font-medium text-[#F7F3ED] transition-all duration-200 hover:bg-[#C6A46A] hover:text-[#090909] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] whitespace-nowrap"
          >
            <Instagram className="h-4 w-4 shrink-0" />
            <span>{copy.reels.profileCta}</span>
            <ArrowIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </a>
        </MotionReveal>
      </div>
    </section>
  );
}
