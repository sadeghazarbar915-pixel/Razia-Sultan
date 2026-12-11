'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import { Maximize2 } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import MotionReveal from './MotionReveal';
import Lightbox from './Lightbox';

export default function PortfolioGallery() {
  const { locale, copy } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = copy.portfolio.items;

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % items.length;
    });
  }, [items.length]);

  const getLayoutClasses = (
    index: number
  ): { wrapper: string; aspect: string } => {
    switch (index) {
      case 0:
        return {
          wrapper: 'sm:col-span-1 md:col-span-5',
          aspect: 'aspect-[3/4] md:h-[580px] md:aspect-auto',
        };
      case 1:
        return {
          wrapper: 'sm:col-span-1 md:col-span-7',
          aspect: 'aspect-[3/4] md:h-[580px] md:aspect-auto',
        };
      case 2:
        return {
          wrapper: 'sm:col-span-1 md:col-span-4',
          aspect: 'aspect-[3/4]',
        };
      case 3:
        return {
          wrapper: 'sm:col-span-1 md:col-span-4 md:mt-10',
          aspect: 'aspect-[3/4]',
        };
      case 4:
        return {
          wrapper: 'sm:col-span-1 md:col-span-4',
          aspect: 'aspect-[3/4]',
        };
      case 5:
        return {
          wrapper: 'sm:col-span-1 md:col-span-6',
          aspect: 'aspect-[4/4.6]',
        };
      default:
        return {
          wrapper: 'sm:col-span-2 md:col-span-6',
          aspect: 'aspect-[4/4.6]',
        };
    }
  };

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#090909] py-20 lg:py-32"
    >
      {/* Subtle overhead gallery ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(198,164,106,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3 text-xs text-[#C6A46A]">
              <span aria-hidden="true" className="h-px w-8 bg-[#C6A46A]" />
              <span>{copy.portfolio.index}</span>
              <span aria-hidden="true" className="text-[#C6A46A]/45">
                ·
              </span>
              <span
                dir="ltr"
                className="font-[family-name:var(--font-cormorant)] tracking-[0.24em]"
              >
                {copy.portfolio.eyebrow}
              </span>
            </div>
            <h2
              id="portfolio-heading"
              className={`mt-4 text-balance text-3xl font-light text-[#FFFFFF] sm:text-4xl ${
                locale === 'en'
                  ? 'font-[family-name:var(--font-cormorant)] lg:text-5xl'
                  : 'lg:text-[2.65rem]'
              }`}
            >
              {copy.portfolio.heading}
            </h2>
          </div>

          <p className="max-w-md text-sm font-light leading-[1.95] text-[#E8DED0]/75 sm:text-base">
            {copy.portfolio.intro}
          </p>
        </MotionReveal>

        {/* Asymmetric Editorial Masonry Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-12 md:gap-7 lg:mt-16">
          {items.map((item, index) => {
            const layout = getLayoutClasses(index);
            return (
              <MotionReveal
                key={item.id}
                delay={(index % 3) * 0.08}
                className={layout.wrapper}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`${copy.portfolio.zoomAriaPrefix}: ${item.title}`}
                  className="group relative block w-full overflow-hidden border border-white/12 bg-[#151515] text-start transition-all duration-300 hover:border-[#C6A46A]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A]"
                >
                  <div
                    className={`relative w-full overflow-hidden ${layout.aspect}`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1280px) 45vw, (min-width: 640px) 48vw, 94vw"
                      referrerPolicy="no-referrer"
                      className={`object-cover ${item.objectPositionClass} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                    />

                    {/* Measured bottom contrast scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/82 via-[#090909]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                    />

                    {/* Subtle frosted glass expand affordance */}
                    <span
                      aria-hidden="true"
                      className="luxury-glass-subtle absolute end-4 top-4 flex h-10 w-10 items-center justify-center text-[#F7F3ED] opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>

                    {/* Refined frosted glass caption ribbon */}
                    <div className="absolute inset-x-3 bottom-3 border border-white/12 bg-[#090909]/58 px-4 py-3 backdrop-blur-md transition-colors duration-300 group-hover:border-[#C6A46A]/40 sm:inset-x-4 sm:bottom-4 sm:px-5 sm:py-3.5">
                      <p className="text-sm font-medium text-[#FFFFFF] sm:text-base">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#E8DED0]/75">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>
      </div>

      <Lightbox
        items={items}
        activeIndex={activeIndex}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
