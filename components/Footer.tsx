'use client';

import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { BUSINESS, DESIGNER } from '@/lib/translations';
import { useLanguage } from './LanguageProvider';

export default function Footer() {
  const { dir, copy } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <footer className="bg-[#090909] text-[#E8DED0]">
      {/* Primary Business Information Footer */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              dir="ltr"
              className="inline-block font-[family-name:var(--font-cormorant)] text-2xl font-medium tracking-[0.22em] text-[#FFFFFF] transition-colors hover:text-[#C6A46A]"
            >
              {BUSINESS.brandName}
            </a>
            <p className="mt-3 text-base font-medium text-[#F7F3ED]">
              {copy.brand.displayName} — {copy.brand.professionalTitle}
            </p>
            <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-[#E8DED0]/70">
              {copy.footer.bio}
            </p>
            <p className="mt-4 text-xs text-[#C6A46A]/90">
              {copy.brand.locationFull}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium text-[#C6A46A]">
              {copy.footer.sectionsHeading}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {copy.header.allSectionLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[#E8DED0]/75 transition-colors hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Raziyeh Soltani Direct Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-medium text-[#C6A46A]">
              {copy.footer.contactHeading}
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={BUSINESS.instagramDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#FFFFFF] transition-colors hover:text-[#C6A46A]"
                >
                  <span>{copy.footer.bookingLinkLabel}</span>
                  <ArrowIcon className="h-3.5 w-3.5 shrink-0 text-[#C6A46A]" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#E8DED0]/75 transition-colors hover:text-[#FFFFFF]"
                >
                  <span>{copy.footer.instagramLabel}</span>
                  <span dir="ltr">{BUSINESS.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 text-[#E8DED0]/75 transition-colors hover:text-[#FFFFFF]"
                >
                  <span>{copy.footer.phoneLabel}</span>
                  <span dir="ltr" className="tabular-nums">
                    {BUSINESS.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E8DED0]/75 transition-colors hover:text-[#FFFFFF]"
                >
                  <span>{copy.footer.whatsappLabel}</span>
                  <ArrowIcon className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Subtle, Clearly Separated Website Designer Signature */}
      <div className="border-t border-white/[0.08] bg-[#070707]">
        <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <p className="text-xs text-[#E8DED0]/65">{copy.footer.copyright}</p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#E8DED0]/50">
                <span>{copy.footer.designerCreditPrimary}</span>
                <span aria-hidden="true" className="text-white/20">
                  ·
                </span>
                <span
                  dir="ltr"
                  className="font-[family-name:var(--font-cormorant)] text-xs tracking-wider text-[#E8DED0]/60"
                >
                  {copy.footer.designerCreditSecondary}
                </span>
              </div>
            </div>

            {/* Distinct Designer Links (ScrollCraft — Sadegh Azarbar) */}
            <nav
              aria-label={copy.footer.designerAria}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[#E8DED0]/50"
            >
              <span className="text-[#C6A46A]/75">
                {copy.footer.designerLabel}
              </span>
              <a
                href={DESIGNER.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F7F3ED]"
              >
                {copy.footer.designerLinks.telegram}
              </a>
              <span aria-hidden="true" className="text-white/15">
                ·
              </span>
              <a
                href={DESIGNER.scrollCraftTelegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F7F3ED]"
              >
                {copy.footer.designerLinks.scrollCraftChannel}
              </a>
              <span aria-hidden="true" className="text-white/15">
                ·
              </span>
              <a
                href={DESIGNER.portfolio3dUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F7F3ED]"
              >
                {copy.footer.designerLinks.portfolio3d}
              </a>
              <span aria-hidden="true" className="text-white/15">
                ·
              </span>
              <a
                href={DESIGNER.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F7F3ED]"
              >
                {copy.footer.designerLinks.whatsapp}
              </a>
              <span aria-hidden="true" className="text-white/15">
                ·
              </span>
              <a
                href={DESIGNER.phoneHref}
                dir="ltr"
                className="tabular-nums transition-colors hover:text-[#F7F3ED]"
              >
                {DESIGNER.phoneDisplay}
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
