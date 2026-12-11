'use client';

import type { Locale } from '@/lib/translations';
import { LanguageProvider } from './LanguageProvider';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Services from './Services';
import PortfolioGallery from './PortfolioGallery';
import InstagramReels from './InstagramReels';
import BookingSection from './BookingSection';
import FinalCTA from './FinalCTA';
import Footer from './Footer';
import FloatingBookingCTA from './FloatingBookingCTA';

export default function SiteExperience({
  initialLocale,
}: {
  initialLocale: Locale;
}) {
  return (
    <LanguageProvider initialLocale={initialLocale}>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <PortfolioGallery />
        <InstagramReels />
        <BookingSection />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingBookingCTA />
    </LanguageProvider>
  );
}
