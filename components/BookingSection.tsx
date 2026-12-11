'use client';

import {
  ArrowUpLeft,
  ArrowUpRight,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS } from '@/lib/translations';
import { useLanguage } from './LanguageProvider';
import MotionReveal from './MotionReveal';
import {
  ChampagneRing3D,
  GlassSpecularCard,
  SculpturalOrb,
} from './LuxuryDecor';

export default function BookingSection() {
  const { locale, dir, copy } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#090909] py-20 lg:py-32"
    >
      {/* Ambient architectural studio backlight behind glass sanctuary */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_50%,rgba(198,164,106,0.13),transparent_68%)]"
      />

      <ChampagneRing3D
        sizeClass="h-[440px] w-[440px]"
        className="absolute -bottom-24 -end-16 hidden opacity-60 lg:block"
      />
      <SculpturalOrb
        size="md"
        className="absolute start-10 top-14 hidden opacity-70 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal>
          <GlassSpecularCard
            enableTilt={false}
            className="luxury-glass p-7 sm:p-12 lg:p-16"
          >
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
              {/* Primary Booking Invitation */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-xs text-[#C6A46A]">
                  <span aria-hidden="true" className="h-px w-8 bg-[#C6A46A]" />
                  <span>{copy.booking.index}</span>
                  <span aria-hidden="true" className="text-[#C6A46A]/45">
                    ·
                  </span>
                  <span
                    dir="ltr"
                    className="font-[family-name:var(--font-cormorant)] tracking-[0.24em]"
                  >
                    {copy.booking.eyebrow}
                  </span>
                </div>

                <h2
                  id="booking-heading"
                  className={`mt-5 text-balance text-3xl font-light leading-[1.28] text-[#FFFFFF] sm:text-4xl ${
                    locale === 'en'
                      ? 'font-[family-name:var(--font-cormorant)] lg:text-5xl'
                      : 'lg:text-[2.65rem]'
                  }`}
                >
                  {copy.booking.heading}
                </h2>

                <p className="mt-6 max-w-xl text-sm font-light leading-[2] text-[#E8DED0]/85 sm:text-base">
                  {copy.booking.description}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href={BUSINESS.instagramDmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="luxury-gold-btn group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-semibold text-[#090909] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] sm:w-auto whitespace-nowrap"
                  >
                    <Send className="h-4 w-4 shrink-0" />
                    <span>{copy.booking.primaryCta}</span>
                    <ArrowIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                <div className="mt-9 flex items-center gap-2.5 border-t border-white/10 pt-6 text-sm text-[#E8DED0]/82">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C6A46A]" />
                  <span>
                    {copy.booking.locationPrefix}: {copy.brand.locationFull}
                  </span>
                </div>
              </div>

              {/* Direct Verified Contact Channels (CSS logical border-s & ps) */}
              <div className="flex flex-col divide-y divide-white/10 border-t border-white/10 pt-6 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-12 lg:pt-0">
                <p className="pb-4 text-xs font-medium tracking-wider text-[#C6A46A]">
                  {copy.booking.contactHeading}
                </p>

                {/* Phone Call */}
                <a
                  href={BUSINESS.phoneHref}
                  className="group flex min-h-[72px] items-center justify-between gap-4 py-5 transition-colors hover:text-[#C6A46A]"
                >
                  <div className="flex items-center gap-4">
                    <span className="luxury-glass-subtle flex h-11 w-11 shrink-0 items-center justify-center text-[#C6A46A] transition-colors group-hover:border-[#C6A46A]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#E8DED0]/62">
                        {copy.booking.channels.phoneLabel}
                      </p>
                      <p
                        dir="ltr"
                        className="mt-1 text-base font-medium text-[#FFFFFF] tabular-nums transition-colors group-hover:text-[#C6A46A]"
                      >
                        {BUSINESS.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowIcon className="h-4 w-4 shrink-0 text-[#E8DED0]/45 transition-all group-hover:-translate-y-0.5 group-hover:text-[#C6A46A]" />
                </a>

                {/* WhatsApp */}
                <a
                  href={BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[72px] items-center justify-between gap-4 py-5 transition-colors hover:text-[#C6A46A]"
                >
                  <div className="flex items-center gap-4">
                    <span className="luxury-glass-subtle flex h-11 w-11 shrink-0 items-center justify-center text-[#C6A46A] transition-colors group-hover:border-[#C6A46A]">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#E8DED0]/62">
                        {copy.booking.channels.whatsappLabel}
                      </p>
                      <p className="mt-1 text-base font-medium text-[#FFFFFF] transition-colors group-hover:text-[#C6A46A]">
                        {copy.booking.channels.whatsappValue}
                      </p>
                    </div>
                  </div>
                  <ArrowIcon className="h-4 w-4 shrink-0 text-[#E8DED0]/45 transition-all group-hover:-translate-y-0.5 group-hover:text-[#C6A46A]" />
                </a>

                {/* Instagram Profile */}
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[72px] items-center justify-between gap-4 py-5 transition-colors hover:text-[#C6A46A]"
                >
                  <div className="flex items-center gap-4">
                    <span className="luxury-glass-subtle flex h-11 w-11 shrink-0 items-center justify-center text-[#C6A46A] transition-colors group-hover:border-[#C6A46A]">
                      <Instagram className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#E8DED0]/62">
                        {copy.booking.channels.instagramLabel}
                      </p>
                      <p
                        dir="ltr"
                        className="mt-1 text-base font-medium text-[#FFFFFF] transition-colors group-hover:text-[#C6A46A]"
                      >
                        {BUSINESS.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowIcon className="h-4 w-4 shrink-0 text-[#E8DED0]/45 transition-all group-hover:-translate-y-0.5 group-hover:text-[#C6A46A]" />
                </a>
              </div>
            </div>
          </GlassSpecularCard>
        </MotionReveal>
      </div>
    </section>
  );
}
