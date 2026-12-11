import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Vazirmatn } from 'next/font/google';
import './globals.css';
import { TRANSLATIONS } from '@/lib/translations';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const appUrl =
  process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
    ? process.env.APP_URL
    : undefined;

const faSeo = TRANSLATIONS.fa.seo;

export const metadata: Metadata = {
  metadataBase: appUrl ? new URL(appUrl) : undefined,
  title: faSeo.title,
  description: faSeo.description,
  keywords: [
    'میکاپ عروس در باغ‌ملک',
    'میکاپ تخصصی عروس باغ‌ملک',
    'آرایش عروس در باغ‌ملک خوزستان',
    'میکاپ آرتیست عروس باغ‌ملک',
    'راضیه سلطانی',
    'Raziyeh Soltani Bridal Makeup',
    'Bridal Makeup Bagh-e Malek',
  ],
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

export const viewport: Viewport = {
  themeColor: '#090909',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#090909] text-[#F7F3ED]"
      >
        {children}
      </body>
    </html>
  );
}
