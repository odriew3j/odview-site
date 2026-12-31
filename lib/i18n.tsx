"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "fa" | "en";
export type Localized = { fa: string; en: string };

/**
 * All UI strings live here. Content items (works, blog posts) carry their
 * own { fa, en } fields in lib/content.ts.
 */
export const t = {
  nav: {
    meetp: { fa: "میت‌پی", en: "Meet-P" },
    works: { fa: "کارها", en: "Works" },
    blog: { fa: "وبلاگ", en: "Blog" },
    about: { fa: "درباره ما", en: "About" },
    contact: { fa: "تماس", en: "Contact" },
    startMeeting: { fa: "شروع جلسه", en: "Start a meeting" },
    menu: { fa: "منو", en: "Menu" },
    closeMenu: { fa: "بستن منو", en: "Close menu" },
    toggleTheme: { fa: "تغییر حالت روشن/تیره", en: "Toggle light/dark mode" },
    toggleLang: { fa: "Switch to English", en: "تغییر به فارسی" },
  },
  footer: {
    tagline: {
      fa: "استودیوی نرم‌افزاری برای ساختن محصول‌های وب، موبایل و ابزارهای ارتباطی.",
      en: "A software studio building web, mobile and communication products.",
    },
    product: { fa: "محصول", en: "Product" },
    studio: { fa: "استودیو", en: "Studio" },
    legal: { fa: "قوانین", en: "Legal" },
    privacy: { fa: "حریم خصوصی", en: "Privacy" },
    terms: { fa: "شرایط استفاده", en: "Terms" },
    support: { fa: "پشتیبانی", en: "Support" },
    rights: {
      fa: "© ۲۰۲۶ ODView — Original Digital View. همه حقوق محفوظ است.",
      en: "© 2026 ODView — Original Digital View. All rights reserved.",
    },
  },
  home: {
    eyebrow: { fa: "Original Digital View", en: "Original Digital View" },
    heroTitle: {
      fa: "محصول دیجیتال می‌سازیم؛ از ایده تا انتشار.",
      en: "We build digital products, from idea to release.",
    },
    heroBody: {
      fa: "ODView یک استودیوی نرم‌افزاری در حال رشد است. اپلیکیشن وب و موبایل، ابزارهای جلسه و ارتباط آنلاین و پروژه‌های متن‌باز می‌سازیم — ساده، سریع و بدون حاشیه.",
      en: "ODView is a growing software studio. We build web and mobile apps, online meeting and communication tools, and open-source projects — simple, fast, and without the bloat.",
    },
    heroPrimary: { fa: "آشنایی با میت‌پی", en: "Meet Meet-P" },
    heroSecondary: { fa: "دیدن کارها", en: "See our works" },
    whatTitle: { fa: "چه کار می‌کنیم؟", en: "What we do" },
    what: [
      {
        title: { fa: "اپلیکیشن وب و موبایل", en: "Web & mobile apps" },
        body: {
          fa: "طراحی و توسعه محصول‌های وب و اندروید، از نمونه اولیه تا نسخه منتشرشده در مارکت‌ها.",
          en: "Designing and developing web and Android products, from first prototype to a published store release.",
        },
      },
      {
        title: { fa: "ابزارهای جلسه و ارتباط", en: "Meeting & communication tools" },
        body: {
          fa: "جلسه تصویری، چت و اشتراک صفحه روی زیرساخت شبکه‌ای که خودمان می‌سازیم و می‌شناسیم.",
          en: "Video meetings, chat and screen sharing on network infrastructure we build and understand ourselves.",
        },
      },
      {
        title: { fa: "متن‌باز و آزمایش", en: "Open source & experiments" },
        body: {
          fa: "بخشی از کارمان را متن‌باز منتشر می‌کنیم تا هم یاد بگیریم، هم دیگران بتوانند استفاده کنند.",
          en: "We publish part of our work as open source — to learn in public and let others build on it.",
        },
      },
    ],
    featuredEyebrow: { fa: "محصول ویژه", en: "Featured product" },
    featuredTitle: {
      fa: "میت‌پی؛ جلسه آنلاین بدون حساب کاربری",
      en: "Meet-P — online meetings without an account",
    },
    featuredBody: {
      fa: "با یک کد اتاق وارد جلسه شوید: تصویر، صدا، چت و اشتراک صفحه، در مرورگر یا اندروید. بدون ثبت‌نام، بدون تبلیغ، بدون ردیابی.",
      en: "Join a meeting with a room code: video, audio, chat and screen sharing, in the browser or on Android. No sign-up, no ads, no tracking.",
    },
    featuredCta: { fa: "شروع یا ورود به جلسه", en: "Start / join a meeting" },
    featuredMore: { fa: "بیشتر درباره میت‌پی", en: "More about Meet-P" },
    worksTitle: { fa: "کارهای منتخب", en: "Selected works" },
    worksMore: { fa: "همه کارها", en: "All works" },
    blogTitle: { fa: "از وبلاگ", en: "From the blog" },
    blogMore: { fa: "همه نوشته‌ها", en: "All posts" },
    readMore: { fa: "ادامه مطلب", en: "Read more" },
    ctaTitle: {
      fa: "پروژه‌ای در ذهن دارید؟",
      en: "Have a project in mind?",
    },
    ctaBody: {
      fa: "برای همکاری، پشتیبانی محصول‌ها یا فقط یک سلام، به ما ایمیل بزنید.",
      en: "For collaboration, product support, or just to say hello, email us.",
    },
  },
  meetp: {
    eyebrow: { fa: "محصول ODView", en: "An ODView product" },
    title: { fa: "میت‌پی (Meet-P)", en: "Meet-P" },
    lead: {
      fa: "جلسه آنلاین ساده: نام و کد اتاق را وارد کنید و با تصویر، صدا، چت و اشتراک صفحه با بقیه صحبت کنید؛ در اندروید یا مرورگر.",
      en: "Simple online meetings: enter your name and a room code to talk with video, audio, chat and screen sharing — on Android or in the browser.",
    },
    start: { fa: "شروع یا ورود به جلسه", en: "Start / join a meeting" },
    featuresTitle: { fa: "امکانات", en: "Features" },
    features: [
      {
        title: { fa: "ورود با کد اتاق", en: "Join by room code" },
        body: {
          fa: "بدون حساب کاربری و ثبت‌نام؛ یک کد بسازید و برای بقیه بفرستید.",
          en: "No account or sign-up; create a code and share it with others.",
        },
      },
      {
        title: { fa: "تصویر و صدا", en: "Video & audio" },
        body: {
          fa: "دوربین و میکروفون با امکان قطع و وصل در هر لحظه، تا ۸ نفر در هر اتاق.",
          en: "Camera and microphone you can toggle anytime, up to 8 people per room.",
        },
      },
      {
        title: { fa: "چت و اشتراک صفحه", en: "Chat & screen share" },
        body: {
          fa: "پیام متنی در کنار جلسه و اشتراک صفحه برای ارائه و آموزش.",
          en: "Text chat alongside the meeting, plus screen sharing for presenting and teaching.",
        },
      },
      {
        title: { fa: "اندروید و مرورگر", en: "Android & browser" },
        body: {
          fa: "اپ اندروید و نسخه وب با هم کار می‌کنند؛ هرکس با وسیله خودش وارد می‌شود.",
          en: "The Android app and the web version work together; everyone joins from their own device.",
        },
      },
      {
        title: { fa: "بدون تبلیغ و ردیابی", en: "No ads, no tracking" },
        body: {
          fa: "نه تبلیغ داریم، نه ابزار تحلیلی و نه فروش داده. جزئیات در صفحه حریم خصوصی.",
          en: "No ads, no analytics, no selling data. Details are on the privacy page.",
        },
      },
      {
        title: { fa: "فارسی و انگلیسی", en: "Persian & English" },
        body: {
          fa: "رابط کاربری دوزبانه با پوسته روشن و تیره.",
          en: "A bilingual interface with light and dark themes.",
        },
      },
    ],
    downloadTitle: { fa: "دانلود اپ", en: "Download the app" },
    downloadBody: {
      fa: "نسخه وب همین حالا آماده است و اپ اندروید را هم می‌توانید مستقیم از همین‌جا دانلود کنید. انتشار در کافه‌بازار و مایکت در مسیر است.",
      en: "The web version is ready now, and you can download the Android app directly from here. Cafe Bazaar and Myket releases are on the way.",
    },
    androidDownload: {
      fa: "دانلود مستقیم اپ اندروید",
      en: "Download the Android app",
    },
    androidVersion: { fa: "نسخه ۱٫۰٫۰ · APK", en: "Version 1.0.0 · APK" },
    webVersion: { fa: "نسخه وب", en: "Web version" },
    availableNow: { fa: "همین حالا در دسترس", en: "Available now" },
    comingSoon: { fa: "به‌زودی", en: "Coming soon" },
    bazaar: { fa: "کافه‌بازار", en: "Cafe Bazaar" },
    myket: { fa: "مایکت", en: "Myket" },
    howTitle: { fa: "چطور کار می‌کند؟", en: "How it works" },
    steps: [
      {
        fa: "در meet.odview.ir یا اپ اندروید، نام نمایشی‌تان را وارد کنید.",
        en: "Enter your display name at meet.odview.ir or in the Android app.",
      },
      {
        fa: "کد اتاق را خالی بگذارید تا اتاق جدید ساخته شود، یا کد دعوت را وارد کنید.",
        en: "Leave the room code empty to create a new room, or enter an invite code.",
      },
      {
        fa: "لینک یا کد را برای بقیه بفرستید و جلسه را شروع کنید.",
        en: "Share the link or code with others and start the meeting.",
      },
    ],
    privacyNote: {
      fa: "درباره داده‌های جلسه در صفحه حریم خصوصی بخوانید.",
      en: "Read how meeting data is handled on the privacy page.",
    },
  },
  works: {
    title: { fa: "کارها", en: "Works" },
    lead: {
      fa: "محصول‌ها و پروژه‌هایی که ساخته‌ایم یا در ساختشان نقش داشته‌ایم.",
      en: "Products and projects we have built or helped build.",
    },
    visit: { fa: "مشاهده", en: "Visit" },
  },
  blog: {
    title: { fa: "وبلاگ", en: "Blog" },
    lead: {
      fa: "یادداشت‌هایی درباره ساختن محصول، شبکه و انتشار نرم‌افزار.",
      en: "Notes on building products, networks, and shipping software.",
    },
    readMore: { fa: "ادامه مطلب", en: "Read more" },
    back: { fa: "بازگشت به وبلاگ", en: "Back to blog" },
  },
  about: {
    title: { fa: "درباره ODView", en: "About ODView" },
    lead: {
      fa: "ODView یعنی Original Digital View؛ استودیویی کوچک و در حال رشد که محصول دیجیتال می‌سازد و منتشر می‌کند.",
      en: "ODView stands for Original Digital View — a small, growing studio that builds and ships digital products.",
    },
    storyTitle: { fa: "داستان ما", en: "Our story" },
    story: [
      {
        fa: "ODView از دل پروژه‌های دانشگاهی و فریلنسری شروع شد: جایی که ساختن یک ابزار جلسه آنلاین برای درس شبکه‌های کامپیوتری، به محصولی واقعی تبدیل شد که حالا برای انتشار عمومی آماده می‌شود.",
        en: "ODView grew out of university and freelance projects: building an online meeting tool for a computer networks course turned into a real product, now being prepared for public release.",
      },
      {
        fa: "امروز تیم کوچکی هستیم و قدم‌به‌قدم بزرگ‌تر می‌شویم. تمرکزمان روی محصول‌های ساده و کاربردی است؛ چیزهایی که واقعاً استفاده می‌شوند، نه فقط نمایش داده می‌شوند.",
        en: "Today we are a small team, growing step by step. Our focus is simple, useful products — things people actually use, not just demos.",
      },
    ],
    valuesTitle: { fa: "ارزش‌های ما", en: "What we value" },
    values: [
      {
        title: { fa: "سادگی", en: "Simplicity" },
        body: {
          fa: "اگر کاربر برای شروع نیاز به آموزش داشته باشد، هنوز کارمان تمام نشده است.",
          en: "If a user needs a manual to get started, our work is not done yet.",
        },
      },
      {
        title: { fa: "حریم خصوصی", en: "Privacy" },
        body: {
          fa: "داده کمتر، اعتماد بیشتر. محصول‌هایمان را بدون تبلیغ و ردیابی می‌سازیم.",
          en: "Less data, more trust. We build our products without ads or tracking.",
        },
      },
      {
        title: { fa: "انتشار واقعی", en: "Shipping for real" },
        body: {
          fa: "پروژه وقتی تمام است که دست کاربر برسد؛ در مارکت، روی وب یا متن‌باز.",
          en: "A project is done when it reaches users — in a store, on the web, or as open source.",
        },
      },
    ],
    teamTitle: { fa: "تیم", en: "Team" },
    teamBody: {
      fa: "ODView با یک نفر شروع شد و در مسیر تبدیل‌شدن به یک تیم است. اگر به ساختن محصول علاقه دارید و دوست دارید بخشی از این مسیر باشید، به ما ایمیل بزنید.",
      en: "ODView started with one person and is on its way to becoming a team. If you love building products and would like to be part of that path, email us.",
    },
    founderRole: { fa: "بنیان‌گذار و توسعه‌دهنده", en: "Founder & developer" },
    founderBio: {
      fa: "دانشجوی مهندسی کامپیوتر و توسعه‌دهنده فریلنسر؛ سازنده میت‌پی و ODView.",
      en: "Computer engineering student and freelance developer; creator of Meet-P and ODView.",
    },
    openSeat: { fa: "جای شما؟", en: "Your seat?" },
    openSeatBio: {
      fa: "تیم در حال رشد است؛ برای همکاری در تماس باشید.",
      en: "The team is growing; get in touch about collaborating.",
    },
    contactTitle: { fa: "تماس با ما", en: "Contact us" },
    contactBody: {
      fa: "برای پشتیبانی، همکاری یا گزارش مشکل:",
      en: "For support, collaboration, or reporting a problem:",
    },
  },
} as const;

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Pick the string for the current language. */
  s: (v: Localized) => string;
  /** Prefix an internal path with the current language (/fa/... or /en/...). */
  href: (path: string) => string;
};

/** Language named by a URL path, e.g. /en/works -> "en"; null when unprefixed. */
export function langFromPath(pathname: string): Lang | null {
  const seg = pathname.split("/").filter(Boolean)[0];
  return seg === "fa" || seg === "en" ? seg : null;
}

/** The same page in another language: /fa/works <-> /en/works, / -> /en */
export function pathInLang(pathname: string, lang: Lang): string {
  const rest = langFromPath(pathname)
    ? pathname.replace(/^\/(fa|en)(?=\/|$)/, "")
    : pathname === "/"
      ? ""
      : pathname;
  return `/${lang}${rest === "/" ? "" : rest}`;
}

export function localizedHref(path: string, lang: Lang): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (langFromPath(path)) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

const LangContext = createContext<Ctx>({
  lang: "fa",
  setLang: () => {},
  s: (v) => v.fa,
  href: (path) => localizedHref(path, "fa"),
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const [lang, setLangState] = useState<Lang>(
    () => langFromPath(pathname) ?? "fa",
  );

  // Client-side navigation into /en/... or /fa/... switches the language too.
  useEffect(() => {
    const fromPath = langFromPath(pathname);
    if (fromPath && fromPath !== lang) {
      setLangState(fromPath);
      document.documentElement.lang = fromPath;
      document.documentElement.dir = fromPath === "fa" ? "rtl" : "ltr";
      try {
        localStorage.setItem("odview-lang", fromPath);
      } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    // The URL wins: /en/... is English and /fa/... is Persian, and visiting
    // one saves it as the preferred language. Unprefixed pages fall back to
    // the language the inline script in layout.tsx applied before paint.
    const fromPath = langFromPath(window.location.pathname);
    const saved = document.documentElement.lang;
    const next = fromPath ?? (saved === "en" || saved === "fa" ? saved : "fa");
    setLangState(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "fa" ? "rtl" : "ltr";
    if (fromPath) {
      try {
        localStorage.setItem("odview-lang", fromPath);
      } catch {}
    }
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("odview-lang", l);
    } catch {}
    document.documentElement.lang = l;
    document.documentElement.dir = l === "fa" ? "rtl" : "ltr";
  }, []);

  const s = useCallback((v: Localized) => v[lang], [lang]);
  const href = useCallback((path: string) => localizedHref(path, lang), [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, s, href }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
