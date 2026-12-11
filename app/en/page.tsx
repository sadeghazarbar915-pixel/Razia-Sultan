import type { Metadata } from 'next';
import SiteExperience from '@/components/SiteExperience';
import { BUSINESS, TRANSLATIONS } from '@/lib/translations';

const enSeo = TRANSLATIONS.en.seo;

export const metadata: Metadata = {
  title: enSeo.title,
  description: enSeo.description,
  keywords: [
    'Raziyeh Soltani Bridal Makeup',
    'Bridal Makeup Bagh-e Malek',
    'Professional Bridal Makeup Artist Khuzestan Iran',
    'Bridal Makeup Artist Bagh-e Malek',
    'RAZIYEH SOLTANI',
  ],
  alternates: {
    canonical: '/en',
    languages: {
      fa: '/',
      en: '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    title: enSeo.title,
    description: enSeo.description,
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['fa_IR'],
    siteName: enSeo.siteName,
    url: '/en',
    images: [
      {
        url: '/images/raziyeh-hero.webp',
        width: 890,
        height: 941,
        alt: enSeo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: enSeo.title,
    description: enSeo.description,
    images: ['/images/raziyeh-hero.webp'],
  },
};

const enJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: BUSINESS.brandName,
  alternateName: 'راضیه سلطانی — میکاپ تخصصی عروس',
  inLanguage: 'en',
  description: enSeo.description,
  telephone: BUSINESS.phoneInternational,
  areaServed: {
    '@type': 'City',
    name: 'Bagh-e Malek',
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: 'Khuzestan',
      containedInPlace: {
        '@type': 'Country',
        name: 'Iran',
      },
    },
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bagh-e Malek',
    addressRegion: 'Khuzestan',
    addressCountry: 'IR',
  },
  sameAs: [BUSINESS.instagramUrl],
  image: '/images/raziyeh-hero.webp',
  knowsAbout: ['Bridal Makeup', 'Professional Bridal Makeup Artist'],
};

export default function EnglishHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(enJsonLd) }}
      />
      <SiteExperience initialLocale="en" />
    </>
  );
}
