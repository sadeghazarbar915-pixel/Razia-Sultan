import type { Metadata } from 'next';
import SiteExperience from '@/components/SiteExperience';
import { BUSINESS, TRANSLATIONS } from '@/lib/translations';

const faSeo = TRANSLATIONS.fa.seo;

export const metadata: Metadata = {
  title: faSeo.title,
  description: faSeo.description,
  alternates: {
    canonical: '/',
    languages: {
      fa: '/',
      en: '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    title: faSeo.title,
    description: faSeo.description,
    type: 'website',
    locale: 'fa_IR',
    alternateLocale: ['en_US'],
    siteName: faSeo.siteName,
    url: '/',
    images: [
      {
        url: '/images/raziyeh-hero.webp',
        width: 890,
        height: 941,
        alt: faSeo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: faSeo.title,
    description: faSeo.description,
    images: ['/images/raziyeh-hero.webp'],
  },
};

const faJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: `${BUSINESS.persianName} | ${BUSINESS.brandName}`,
  alternateName: 'Raziyeh Soltani Bridal Makeup',
  inLanguage: 'fa',
  description: faSeo.description,
  telephone: BUSINESS.phoneInternational,
  areaServed: {
    '@type': 'City',
    name: 'باغ‌ملک',
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: 'خوزستان',
      containedInPlace: {
        '@type': 'Country',
        name: 'ایران',
      },
    },
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'باغ‌ملک',
    addressRegion: 'خوزستان',
    addressCountry: 'IR',
  },
  sameAs: [BUSINESS.instagramUrl],
  image: '/images/raziyeh-hero.webp',
  knowsAbout: ['میکاپ تخصصی عروس', 'Bridal Makeup'],
};

export default function PersianHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faJsonLd) }}
      />
      <SiteExperience initialLocale="fa" />
    </>
  );
}
