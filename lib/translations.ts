export type Locale = 'fa' | 'en';

export interface LocalizedNavItem {
  id: string;
  label: string;
  href: string;
}

export interface LocalizedServiceItem {
  id: string;
  index: string;
  title: string;
  eyebrow: string;
  description: string;
  pillars: string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface LocalizedPortfolioItem {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  subtitle: string;
  alt: string;
  objectPositionClass: string;
}

export interface LocalizedReelItem {
  id: string;
  index: string;
  reelCode: string;
  title: string;
  subtitle: string;
  url: string;
  embedUrl: string;
}

export interface SiteCopy {
  locale: Locale;
  dir: 'rtl' | 'ltr';
  seo: {
    title: string;
    description: string;
    siteName: string;
    ogLocale: string;
    ogImageAlt: string;
  };
  brand: {
    displayName: string;
    professionalTitle: string;
    englishTitle: string;
    locationShort: string;
    locationFull: string;
    atelierTag: string;
  };
  header: {
    navAriaLabel: string;
    mobileNavAriaLabel: string;
    openMenuAria: string;
    closeMenuAria: string;
    bookCta: string;
    mobileBookCta: string;
    navItems: LocalizedNavItem[];
    allSectionLinks: LocalizedNavItem[];
    languageSwitcherAria: string;
    quickCall: string;
    quickWhatsapp: string;
    quickInstagram: string;
  };
  hero: {
    sectionAria: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    portraitAlt: string;
    floatingLabel: string;
  };
  about: {
    index: string;
    eyebrow: string;
    heading: string;
    quote: string;
    paragraphs: string[];
    portraitAlt: string;
    details: {
      specialtyLabel: string;
      specialtyValue: string;
      locationLabel: string;
      locationValue: string;
      bookingLabel: string;
    };
    cta: string;
  };
  services: {
    index: string;
    eyebrow: string;
    heading: string;
    intro: string;
    consultationNote: string;
    items: LocalizedServiceItem[];
  };
  portfolio: {
    index: string;
    eyebrow: string;
    heading: string;
    intro: string;
    zoomAriaPrefix: string;
    items: LocalizedPortfolioItem[];
    lightbox: {
      dialogAriaPrefix: string;
      closeAria: string;
      prevAria: string;
      nextAria: string;
      consultCta: string;
    };
  };
  reels: {
    index: string;
    eyebrow: string;
    heading: string;
    intro: string;
    reelTagPrefix: string;
    officialPreviewHeader: string;
    closePreview: string;
    closePreviewAria: string;
    embedFallbackNote: string;
    watchOnInstagram: string;
    loadOfficialPreview: string;
    directReelLink: string;
    watchReelAriaPrefix: string;
    profileCta: string;
    items: LocalizedReelItem[];
  };
  booking: {
    index: string;
    eyebrow: string;
    heading: string;
    description: string;
    primaryCta: string;
    locationPrefix: string;
    contactHeading: string;
    channels: {
      phoneLabel: string;
      whatsappLabel: string;
      whatsappValue: string;
      instagramLabel: string;
    };
  };
  finalCta: {
    heading: string;
    cta: string;
  };
  footer: {
    bio: string;
    sectionsHeading: string;
    contactHeading: string;
    bookingLinkLabel: string;
    instagramLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    copyright: string;
    designerLabel: string;
    designerAria: string;
    designerCreditPrimary: string;
    designerCreditSecondary: string;
    designerLinks: {
      telegram: string;
      scrollCraftChannel: string;
      portfolio3d: string;
      whatsapp: string;
    };
  };
  floatingCta: {
    label: string;
    ariaLabel: string;
  };
}

export const BUSINESS = {
  brandName: 'RAZIYEH SOLTANI',
  persianName: 'راضیه سلطانی',
  instagramHandle: '@raziyeh.soltanii',
  instagramUrl: 'https://www.instagram.com/raziyeh.soltanii/',
  instagramDmUrl: 'https://ig.me/m/raziyeh.soltanii',
  phoneDisplay: '09168241094',
  phoneInternational: '+989168241094',
  phoneHref: 'tel:+989168241094',
  whatsappUrl: 'https://wa.me/989168241094',
} as const;

export const DESIGNER = {
  persianName: 'صادق آذربار',
  englishName: 'Sadegh Azarbar',
  brand: 'ScrollCraft',
  telegramUrl: 'https://t.me/sadeghazarbar',
  scrollCraftTelegramUrl: 'https://t.me/ScrollCraft',
  portfolio3dUrl: 'https://t.me/ScrollCraft23',
  phoneDisplay: '09027323489',
  phoneHref: 'tel:+989027323489',
  whatsappUrl: 'https://wa.me/989027323489',
} as const;

export const TRANSLATIONS: Record<Locale, SiteCopy> = {
  fa: {
    locale: 'fa',
    dir: 'rtl',
    seo: {
      title: 'راضیه سلطانی | میکاپ تخصصی عروس در باغ‌ملک خوزستان',
      description:
        'راضیه سلطانی، میکاپ تخصصی عروس در باغ‌ملک خوزستان. مشاهده نمونه‌کارهای میکاپ عروس و دریافت مشاوره و رزرو نوبت از طریق اینستاگرام.',
      siteName: 'RAZIYEH SOLTANI | راضیه سلطانی',
      ogLocale: 'fa_IR',
      ogImageAlt: 'راضیه سلطانی — میکاپ تخصصی عروس در باغ‌ملک خوزستان',
    },
    brand: {
      displayName: 'راضیه سلطانی',
      professionalTitle: 'میکاپ تخصصی عروس',
      englishTitle: 'BRIDAL MAKEUP ARTIST',
      locationShort: 'باغ‌ملک، خوزستان',
      locationFull: 'باغ‌ملک، خوزستان، ایران',
      atelierTag: 'ATELIER',
    },
    header: {
      navAriaLabel: 'ناوبری اصلی',
      mobileNavAriaLabel: 'ناوبری موبایل',
      openMenuAria: 'باز کردن منوی ناوبری',
      closeMenuAria: 'بستن منو',
      bookCta: 'رزرو نوبت',
      mobileBookCta: 'مشاوره و رزرو نوبت در دایرکت',
      navItems: [
        { id: 'home', label: 'خانه', href: '#home' },
        { id: 'about', label: 'درباره من', href: '#about' },
        { id: 'services', label: 'خدمات', href: '#services' },
        { id: 'portfolio', label: 'نمونه‌کارها', href: '#portfolio' },
        { id: 'instagram', label: 'اینستاگرام', href: '#instagram' },
      ],
      allSectionLinks: [
        { id: 'home', label: 'خانه', href: '#home' },
        { id: 'about', label: 'درباره من', href: '#about' },
        { id: 'services', label: 'خدمات', href: '#services' },
        { id: 'portfolio', label: 'نمونه‌کارها', href: '#portfolio' },
        { id: 'instagram', label: 'اینستاگرام', href: '#instagram' },
        { id: 'booking', label: 'رزرو نوبت', href: '#booking' },
      ],
      languageSwitcherAria: 'تغییر زبان وب‌سایت',
      quickCall: 'تماس',
      quickWhatsapp: 'واتساپ',
      quickInstagram: 'اینستاگرام',
    },
    hero: {
      sectionAria: 'معرفی راضیه سلطانی',
      headline: 'زیبایی تو، امضای هنر من است',
      description:
        'میکاپ تخصصی عروس با ظرافت، دقت و توجه به زیبایی منحصربه‌فرد هر چهره.',
      primaryCta: 'مشاوره و رزرو نوبت',
      secondaryCta: 'مشاهده نمونه‌کارها',
      portraitAlt: 'راضیه سلطانی — میکاپ آرتیست تخصصی عروس در باغ‌ملک خوزستان',
      floatingLabel: 'میکاپ تخصصی عروس · باغ‌ملک',
    },
    about: {
      index: '۰۱',
      eyebrow: 'ABOUT THE ARTIST',
      heading: 'درباره راضیه سلطانی',
      quote: 'اینجام تا قشنگ‌ترین روز زندگیت، همراهت باشم 🤍',
      paragraphs: [
        'هر عروس، داستان و زیبایی منحصربه‌فرد خودش را دارد. در کار من، میکاپ به معنای پنهان کردن چهره نیست؛ بلکه برجسته کردن لطافت، تناسب و درخشش طبیعی خودِ توست تا در یکی از ماندگارترین روزهای زندگی‌ات، با آرامش و اعتمادبه‌نفس بدرخشی.',
        'از انتخاب ظریف‌ترین تناژهای رنگی تا دقت در کوچک‌ترین جزئیات اجرا، همه‌چیز با احترام به سبک شخصی هر عروس و برای خلق خاطره‌ای بی‌نقص در باغ‌ملک، خوزستان انجام می‌شود.',
      ],
      portraitAlt:
        'پرتره راضیه سلطانی، میکاپ آرتیست تخصصی عروس در باغ‌ملک خوزستان',
      details: {
        specialtyLabel: 'تخصص',
        specialtyValue: 'میکاپ تخصصی عروس',
        locationLabel: 'موقعیت',
        locationValue: 'باغ‌ملک، خوزستان',
        bookingLabel: 'مشاوره و نوبت‌دهی',
      },
      cta: 'برای مشاوره روز عروسی پیام بده',
    },
    services: {
      index: '۰۲',
      eyebrow: 'ATELIER SERVICE',
      heading: 'خدمات تخصصی',
      intro:
        'تمرکز کامل بر هنر میکاپ تخصصی عروس؛ با جزئیاتی ظریف که زیبایی طبیعی چهره را در تمام طول مراسم زنده نگه می‌دارد.',
      consultationNote: 'هماهنگی و مشاوره از طریق دایرکت اینستاگرام',
      items: [
        {
          id: 'bridal-makeup',
          index: '۰۱',
          title: 'میکاپ تخصصی عروس',
          eyebrow: 'SIGNATURE BRIDAL MAKEUP',
          description:
            'اجرای میکاپ تخصصی عروس با تمرکز بر ظرافت، هماهنگی با خطوط چهره و جلوه‌ای طبیعی و ماندگار در تمام لحظات روز عروسی و قاب‌های عکاسی.',
          pillars: [
            'توجه دقیق به زیبایی منحصربه‌فرد و فرم طبیعی هر چهره',
            'اجرای ظریف با تمرکز بر تمیزی، درخشش و تعادل رنگ‌ها',
            'مشاوره اختصاصی پیش از مراسم از طریق دایرکت اینستاگرام',
          ],
          image: '/images/gallery/bride-feather-fan.webp',
          imageAlt:
            'نمونه میکاپ تخصصی عروس توسط راضیه سلطانی در باغ‌ملک خوزستان',
          ctaLabel: 'مشاوره و رزرو نوبت',
          ctaHref: BUSINESS.instagramDmUrl,
        },
      ],
    },
    portfolio: {
      index: '۰۳',
      eyebrow: 'BRIDAL PORTFOLIO',
      heading: 'نمونه‌کارهای من',
      intro:
        'گزیده‌ای از اجرای واقعی میکاپ عروس. برای مشاهده جزئیات با کیفیت بالا، روی هر تصویر لمس یا کلیک کنید.',
      zoomAriaPrefix: 'مشاهده بزرگ‌نمایی',
      items: [
        {
          id: 'bride-feather-fan',
          src: '/images/gallery/bride-feather-fan.webp',
          width: 1080,
          height: 1877,
          title: 'میکاپ عروس کلاسیک و لطیف',
          subtitle: 'باغ‌ملک، خوزستان',
          alt: 'میکاپ تخصصی عروس با تاج ظریف و بادبزن پر سفید اثر راضیه سلطانی در باغ‌ملک',
          objectPositionClass: 'object-[50%_18%]',
        },
        {
          id: 'bride-couple-studio',
          src: '/images/gallery/bride-couple-studio.webp',
          width: 1080,
          height: 1495,
          title: 'عروس درخشنده در کنار داماد',
          subtitle: 'میکاپ تخصصی عروس',
          alt: 'آرایش عروس در باغ‌ملک خوزستان — عروس با تاج نقره‌ای و میکاپ درخشان اثر راضیه سلطانی',
          objectPositionClass: 'object-[50%_20%]',
        },
        {
          id: 'bride-tiara-glow',
          src: '/images/gallery/bride-tiara-glow.webp',
          width: 1080,
          height: 1560,
          title: 'میکاپ عروس با درخشش رز و صورتی',
          subtitle: 'تاج نقره‌ای و جلوه روشن',
          alt: 'میکاپ عروس با تاج نقره‌ای و کت خز سفید اثر راضیه سلطانی میکاپ آرتیست عروس باغ‌ملک',
          objectPositionClass: 'object-[50%_15%]',
        },
        {
          id: 'bride-editorial-3',
          src: '/images/gallery/bride-editorial-3.webp',
          width: 422,
          height: 606,
          title: 'میکاپ عروس زیر تور با رنگ‌های گرم',
          subtitle: 'ظرافت چشم و لب',
          alt: 'نمونه‌کار میکاپ تخصصی عروس زیر تور سفید توسط راضیه سلطانی',
          objectPositionClass: 'object-[50%_18%]',
        },
        {
          id: 'bride-editorial-1',
          src: '/images/gallery/bride-editorial-1.webp',
          width: 422,
          height: 637,
          title: 'خط چشم کشیده و میکاپ چشمگیر عروس',
          subtitle: 'کانتورینگ نرم و متعادل',
          alt: 'میکاپ چشم تخصصی عروس با خط چشم ظریف اثر راضیه سلطانی در باغ‌ملک',
          objectPositionClass: 'object-[50%_20%]',
        },
        {
          id: 'bride-editorial-2',
          src: '/images/gallery/bride-editorial-2.webp',
          width: 422,
          height: 637,
          title: 'میکاپ عروس با تم صورتی مخملی',
          subtitle: 'پوست یکدست و شفاف',
          alt: 'میکاپ عروس با تم صورتی و پوست شفاف اثر راضیه سلطانی خوزستان',
          objectPositionClass: 'object-[50%_18%]',
        },
        {
          id: 'bride-editorial-4',
          src: '/images/gallery/bride-editorial-4.webp',
          width: 422,
          height: 606,
          title: 'میکاپ عروس مدرن و اسموکی ملایم',
          subtitle: 'جزئیات دقیق و هماهنگ',
          alt: 'آرایش عروس مدرن و اسموکی ملایم اثر راضیه سلطانی در باغ‌ملک خوزستان',
          objectPositionClass: 'object-[50%_18%]',
        },
      ],
      lightbox: {
        dialogAriaPrefix: 'نمایش بزرگ تصویر',
        closeAria: 'بستن گالری',
        prevAria: 'تصویر قبلی',
        nextAria: 'تصویر بعدی',
        consultCta: 'مشاوره در دایرکت',
      },
    },
    reels: {
      index: '۰۴',
      eyebrow: 'INSTAGRAM REELS',
      heading: 'هنر میکاپ از نزدیک',
      intro:
        'جزئیات نور، بافت پوست و ظرافت اجرای میکاپ عروس را در ریلزهای رسمی اینستاگرام ببینید.',
      reelTagPrefix: 'REEL',
      officialPreviewHeader: 'پیش‌نمایش رسمی اینستاگرام',
      closePreview: 'بستن',
      closePreviewAria: 'بستن پیش‌نمایش و بازگشت به کارت',
      embedFallbackNote:
        'در صورت عدم بارگذاری در شبکه شما، مستقیماً در اینستاگرام مشاهده کنید.',
      watchOnInstagram: 'مشاهده در اینستاگرام',
      loadOfficialPreview: 'پیش‌نمایش رسمی',
      directReelLink: 'لینک مستقیم ریلز',
      watchReelAriaPrefix: 'مشاهده ویدیو در اینستاگرام',
      profileCta: 'مشاهده صفحه اینستاگرام',
      items: [
        {
          id: 'reel-01',
          index: '۰۱',
          reelCode: 'DSaVeu8kYF6',
          title: 'جزئیات و درخشش میکاپ عروس',
          subtitle: 'ویدیوی رسمی در صفحه اینستاگرام @raziyeh.soltanii',
          url: 'https://www.instagram.com/reel/DSaVeu8kYF6/',
          embedUrl: 'https://www.instagram.com/reel/DSaVeu8kYF6/embed/',
        },
        {
          id: 'reel-02',
          index: '۰۲',
          reelCode: 'DRSImtREVHa',
          title: 'نمای نزدیک از اجرای میکاپ تخصصی عروس',
          subtitle: 'ویدیوی رسمی در صفحه اینستاگرام @raziyeh.soltanii',
          url: 'https://www.instagram.com/reel/DRSImtREVHa/',
          embedUrl: 'https://www.instagram.com/reel/DRSImtREVHa/embed/',
        },
      ],
    },
    booking: {
      index: '۰۵',
      eyebrow: 'APPOINTMENTS & CONTACT',
      heading: 'مشاوره و رزرو نوبت',
      description:
        'برای مشاوره و هماهنگی نوبت، از طریق دایرکت اینستاگرام با من در ارتباط باش.',
      primaryCta: 'رزرو نوبت از طریق دایرکت',
      locationPrefix: 'موقعیت',
      contactHeading: 'راه‌های ارتباط مستقیم',
      channels: {
        phoneLabel: 'تماس تلفنی مستقیم',
        whatsappLabel: 'پیام در واتساپ',
        whatsappValue: 'گفت‌وگو و هماهنگی در واتساپ',
        instagramLabel: 'صفحه رسمی اینستاگرام',
      },
    },
    finalCta: {
      heading: 'زیبایی ماندگار، برای خاطره‌ای فراموش‌نشدنی',
      cta: 'همین حالا برای مشاوره پیام بده',
    },
    footer: {
      bio: 'اینجام تا قشنگ‌ترین روز زندگیت، همراهت باشم 🤍',
      sectionsHeading: 'بخش‌های وب‌سایت',
      contactHeading: 'ارتباط و رزرو نوبت راضیه سلطانی',
      bookingLinkLabel: 'رزرو نوبت از طریق دایرکت اینستاگرام',
      instagramLabel: 'اینستاگرام:',
      phoneLabel: 'شماره تماس:',
      whatsappLabel: 'واتساپ مشاوره و نوبت‌دهی',
      copyright: '© راضیه سلطانی — تمامی حقوق برای برند RAZIYEH SOLTANI محفوظ است.',
      designerLabel: 'ارتباط با طراح (ScrollCraft):',
      designerAria: 'راه‌های ارتباطی طراح وب‌سایت',
      designerCreditPrimary: 'طراحی و توسعه وب‌سایت توسط صادق آذربار',
      designerCreditSecondary: 'Designed & Developed by Sadegh Azarbar (ScrollCraft)',
      designerLinks: {
        telegram: 'تلگرام',
        scrollCraftChannel: 'کانال ScrollCraft',
        portfolio3d: 'نمونه‌کار سه‌بعدی',
        whatsapp: 'واتساپ طراح',
      },
    },
    floatingCta: {
      label: 'رزرو نوبت',
      ariaLabel: 'رزرو نوبت و مشاوره از طریق دایرکت اینستاگرام',
    },
  },

  en: {
    locale: 'en',
    dir: 'ltr',
    seo: {
      title: 'Raziyeh Soltani | Professional Bridal Makeup Artist in Bagh-e Malek',
      description:
        'Discover Raziyeh Soltani, a professional bridal makeup artist in Bagh-e Malek, Khuzestan, Iran. Explore bridal makeup work and contact directly for appointment inquiries.',
      siteName: 'RAZIYEH SOLTANI',
      ogLocale: 'en_US',
      ogImageAlt:
        'Raziyeh Soltani — Professional Bridal Makeup Artist in Bagh-e Malek, Khuzestan, Iran',
    },
    brand: {
      displayName: 'Raziyeh Soltani',
      professionalTitle: 'Professional Bridal Makeup Artist',
      englishTitle: 'PROFESSIONAL BRIDAL MAKEUP ARTIST',
      locationShort: 'Bagh-e Malek, Khuzestan',
      locationFull: 'Bagh-e Malek, Khuzestan, Iran',
      atelierTag: 'BRIDAL ATELIER',
    },
    header: {
      navAriaLabel: 'Main navigation',
      mobileNavAriaLabel: 'Mobile navigation',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      bookCta: 'Book Now',
      mobileBookCta: 'Book via Instagram DM',
      navItems: [
        { id: 'home', label: 'Home', href: '#home' },
        { id: 'about', label: 'About', href: '#about' },
        { id: 'services', label: 'Services', href: '#services' },
        { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
        { id: 'instagram', label: 'Instagram', href: '#instagram' },
      ],
      allSectionLinks: [
        { id: 'home', label: 'Home', href: '#home' },
        { id: 'about', label: 'About', href: '#about' },
        { id: 'services', label: 'Services', href: '#services' },
        { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
        { id: 'instagram', label: 'Instagram', href: '#instagram' },
        { id: 'booking', label: 'Booking', href: '#booking' },
      ],
      languageSwitcherAria: 'Switch website language',
      quickCall: 'Call',
      quickWhatsapp: 'WhatsApp',
      quickInstagram: 'Instagram',
    },
    hero: {
      sectionAria: 'Raziyeh Soltani Bridal Makeup Introduction',
      headline: 'Your Beauty, My Signature.',
      description:
        'Professional bridal makeup, thoughtfully designed to highlight your natural beauty and make your special day unforgettable.',
      primaryCta: 'Book Your Appointment',
      secondaryCta: 'Explore My Portfolio',
      portraitAlt:
        'Raziyeh Soltani — Professional Bridal Makeup Artist in Bagh-e Malek, Khuzestan, Iran',
      floatingLabel: 'Bridal Makeup Atelier · Bagh-e Malek',
    },
    about: {
      index: '01',
      eyebrow: 'ABOUT THE ARTIST',
      heading: 'Meet Raziyeh Soltani',
      quote:
        "I'm here to be part of your most beautiful day. 🤍",
      paragraphs: [
        'Every bridal look is created with care, attention to detail, and a focus on your unique beauty. Rather than masking who you are, each brushstroke is crafted to illuminate your natural elegance so you feel calm, radiant, and truly yourself.',
        'From refined tonal harmony to luminous skin finishing, every detail is thoughtfully tailored to celebrate your individuality in Bagh-e Malek, Khuzestan, Iran.',
      ],
      portraitAlt:
        'Portrait of Raziyeh Soltani, Professional Bridal Makeup Artist in Bagh-e Malek, Khuzestan, Iran',
      details: {
        specialtyLabel: 'Specialty',
        specialtyValue: 'Bridal Makeup',
        locationLabel: 'Location',
        locationValue: 'Bagh-e Malek, Khuzestan',
        bookingLabel: 'Consultations & Inquiries',
      },
      cta: 'Message for bridal consultation',
    },
    services: {
      index: '02',
      eyebrow: 'SIGNATURE SERVICE',
      heading: 'Services',
      intro:
        'Dedicated artistry exclusively focused on bridal makeup—refined, luminous, and balanced to photograph timelessly throughout your celebration.',
      consultationNote: 'Consultations & scheduling via Instagram Direct Message',
      items: [
        {
          id: 'bridal-makeup',
          index: '01',
          title: 'Bridal Makeup',
          eyebrow: 'SIGNATURE BRIDAL ARTISTRY',
          description:
            'Bespoke bridal makeup tailored with precision and delicate artistry to elevate your natural features and keep your radiance effortless from ceremony to final portrait.',
          pillars: [
            'Thoughtfully harmonized with your unique facial features and personal style',
            'Delicate precision focused on luminous skin, soft sculpting, and tonal balance',
            'Direct pre-wedding consultation and scheduling via Instagram DM',
          ],
          image: '/images/gallery/bride-feather-fan.webp',
          imageAlt:
            'Signature bridal makeup look by Raziyeh Soltani in Bagh-e Malek, Khuzestan',
          ctaLabel: 'Book Your Appointment',
          ctaHref: BUSINESS.instagramDmUrl,
        },
      ],
    },
    portfolio: {
      index: '03',
      eyebrow: 'SELECTED WORKS',
      heading: 'My Portfolio',
      intro:
        'A curated collection of real bridal looks. Select any portrait to view full-resolution details in the gallery viewer.',
      zoomAriaPrefix: 'View full size',
      items: [
        {
          id: 'bride-feather-fan',
          src: '/images/gallery/bride-feather-fan.webp',
          width: 1080,
          height: 1877,
          title: 'Classic Luminous Bridal Look',
          subtitle: 'Bagh-e Malek, Khuzestan',
          alt: 'Classic bridal makeup with crystal headpiece and white feather fan by Raziyeh Soltani',
          objectPositionClass: 'object-[50%_18%]',
        },
        {
          id: 'bride-couple-studio',
          src: '/images/gallery/bride-couple-studio.webp',
          width: 1080,
          height: 1495,
          title: 'Radiant Bridal Portrait',
          subtitle: 'Signature Bridal Makeup',
          alt: 'Radiant bride and groom portrait showcasing bridal makeup by Raziyeh Soltani in Bagh-e Malek',
          objectPositionClass: 'object-[50%_20%]',
        },
        {
          id: 'bride-tiara-glow',
          src: '/images/gallery/bride-tiara-glow.webp',
          width: 1080,
          height: 1560,
          title: 'Rose-Glow Bridal Elegance',
          subtitle: 'Crystal Tiara & Soft Glow',
          alt: 'Rose-toned glowing bridal makeup with crystal tiara by Raziyeh Soltani',
          objectPositionClass: 'object-[50%_15%]',
        },
        {
          id: 'bride-editorial-3',
          src: '/images/gallery/bride-editorial-3.webp',
          width: 422,
          height: 606,
          title: 'Warm Ethereal Veil Portrait',
          subtitle: 'Delicate Eye & Lip Balance',
          alt: 'Warm-toned bridal makeup beneath white veil by Raziyeh Soltani',
          objectPositionClass: 'object-[50%_18%]',
        },
        {
          id: 'bride-editorial-1',
          src: '/images/gallery/bride-editorial-1.webp',
          width: 422,
          height: 637,
          title: 'Defined Winged Bridal Artistry',
          subtitle: 'Soft Contour & Matte Rose',
          alt: 'Defined winged liner bridal makeup close-up by Raziyeh Soltani',
          objectPositionClass: 'object-[50%_20%]',
        },
        {
          id: 'bride-editorial-2',
          src: '/images/gallery/bride-editorial-2.webp',
          width: 422,
          height: 637,
          title: 'Velvet Pink Bridal Radiance',
          subtitle: 'Flawless Luminous Complexion',
          alt: 'Velvet pink bridal makeup with luminous complexion by Raziyeh Soltani',
          objectPositionClass: 'object-[50%_18%]',
        },
        {
          id: 'bride-editorial-4',
          src: '/images/gallery/bride-editorial-4.webp',
          width: 422,
          height: 606,
          title: 'Modern Soft-Smoky Bridal Look',
          subtitle: 'Sculpted Editorial Finish',
          alt: 'Modern soft-smoky bridal makeup close-up by Raziyeh Soltani in Khuzestan',
          objectPositionClass: 'object-[50%_18%]',
        },
      ],
      lightbox: {
        dialogAriaPrefix: 'Full-screen portrait view',
        closeAria: 'Close lightbox',
        prevAria: 'Previous portrait',
        nextAria: 'Next portrait',
        consultCta: 'Inquire via Instagram DM',
      },
    },
    reels: {
      index: '04',
      eyebrow: 'INSTAGRAM REELS',
      heading: 'Discover My Makeup Art',
      intro:
        'Experience skin texture, lighting, and bridal craftsmanship up close through official Instagram Reels.',
      reelTagPrefix: 'REEL',
      officialPreviewHeader: 'Official Instagram Preview',
      closePreview: 'Close',
      closePreviewAria: 'Close preview and return to card',
      embedFallbackNote:
        'If the embed does not load on your network, open the Reel directly on Instagram.',
      watchOnInstagram: 'Watch on Instagram',
      loadOfficialPreview: 'Official Preview',
      directReelLink: 'Direct Reel link',
      watchReelAriaPrefix: 'Watch Reel on Instagram',
      profileCta: 'Explore Instagram',
      items: [
        {
          id: 'reel-01',
          index: '01',
          reelCode: 'DSaVeu8kYF6',
          title: 'Bridal Glow & Fine Detail',
          subtitle: 'Official Reel on @raziyeh.soltanii',
          url: 'https://www.instagram.com/reel/DSaVeu8kYF6/',
          embedUrl: 'https://www.instagram.com/reel/DSaVeu8kYF6/embed/',
        },
        {
          id: 'reel-02',
          index: '02',
          reelCode: 'DRSImtREVHa',
          title: 'Signature Bridal Makeup Up Close',
          subtitle: 'Official Reel on @raziyeh.soltanii',
          url: 'https://www.instagram.com/reel/DRSImtREVHa/',
          embedUrl: 'https://www.instagram.com/reel/DRSImtREVHa/embed/',
        },
      ],
    },
    booking: {
      index: '05',
      eyebrow: 'BOOKING & INQUIRIES',
      heading: "Let's Make Your Special Day Beautiful",
      description:
        'For consultations and appointment inquiries, feel free to contact me directly on Instagram.',
      primaryCta: 'Book via Instagram',
      locationPrefix: 'Location',
      contactHeading: 'Get in Touch',
      channels: {
        phoneLabel: 'Direct Phone',
        whatsappLabel: 'WhatsApp',
        whatsappValue: 'Message on WhatsApp',
        instagramLabel: 'Official Instagram',
      },
    },
    finalCta: {
      heading: 'Timeless Beauty for Your Unforgettable Day',
      cta: 'Book via Instagram',
    },
    footer: {
      bio: "I'm here to be part of your most beautiful day. 🤍",
      sectionsHeading: 'Explore',
      contactHeading: 'Get in Touch — Raziyeh Soltani',
      bookingLinkLabel: 'Book via Instagram Direct Message',
      instagramLabel: 'Instagram:',
      phoneLabel: 'Phone:',
      whatsappLabel: 'WhatsApp Consultation',
      copyright: '© RAZIYEH SOLTANI — All rights reserved.',
      designerLabel: 'Designer Contact (ScrollCraft):',
      designerAria: 'Website designer contact links',
      designerCreditPrimary: 'Designed & Developed by Sadegh Azarbar',
      designerCreditSecondary: 'ScrollCraft Creative Studio',
      designerLinks: {
        telegram: 'Telegram',
        scrollCraftChannel: 'ScrollCraft',
        portfolio3d: '3D Portfolio',
        whatsapp: 'Designer WhatsApp',
      },
    },
    floatingCta: {
      label: 'Book Now',
      ariaLabel: 'Book your appointment via Instagram Direct Message',
    },
  },
};

export function formatCounter(num: number, locale: Locale): string {
  const padded = String(num).padStart(2, '0');
  if (locale === 'en') return padded;
  const map = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return padded.replace(/\d/g, (d) => map[Number(d)]);
}
