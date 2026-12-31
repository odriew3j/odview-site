import type { Localized } from "./i18n";

/**
 * Portfolio / works.
 * To add a project: append an item here — it appears on /works and
 * (if featured) on the home page automatically.
 */
export type Work = {
  slug: string;
  title: Localized;
  category: Localized;
  description: Localized;
  tags: string[];
  href?: string;
  featured?: boolean;
  year: string;
};

export const works: Work[] = [
  {
    slug: "meet-p",
    title: { fa: "میت‌پی (Meet-P)", en: "Meet-P" },
    category: { fa: "محصول · ابزار جلسه آنلاین", en: "Product · Online meetings" },
    description: {
      fa: "جلسه تصویری، چت و اشتراک صفحه با ورود از طریق کد اتاق؛ اپ اندروید و نسخه وب، بدون حساب کاربری و تبلیغ.",
      en: "Video meetings, chat and screen sharing with join-by-room-code; Android app and web version, no account and no ads.",
    },
    tags: ["Android", "WebSocket", "Python", "Next.js"],
    href: "/meet-p",
    featured: true,
    year: "2026",
  },
  {
    slug: "vahenegar",
    title: { fa: "واهنگار (Vahenegar)", en: "Vahenegar" },
    category: { fa: "پروژه فریلنسری", en: "Freelance project" },
    description: {
      fa: "توسعه و نگهداری یک محصول وب برای مشتری؛ تمرکز روی پایداری، تجربه کاربری و تحویل مرحله‌ای.",
      en: "Development and maintenance of a web product for a client, with a focus on stability, user experience and incremental delivery.",
    },
    tags: ["Web", "Freelance"],
    featured: true,
    year: "2026",
  },
  {
    slug: "missoptic",
    title: {
      fa: "میس‌اپتیک و آذرخش ماشین شرق",
      en: "Missoptic & Azarakhsh Machine Shargh",
    },
    category: { fa: "پروژه فریلنسری", en: "Freelance project" },
    description: {
      fa: "ساخت و بهبود وب‌سایت‌های شرکتی و فروشگاهی؛ از طراحی صفحه‌ها تا اتصال فرم‌ها و محتوای فارسی.",
      en: "Building and improving corporate and store websites — from page design to forms and Persian content.",
    },
    tags: ["Web", "WordPress", "Freelance"],
    featured: true,
    year: "2026",
  },
  // PLACEHOLDER: replace with a real project (or delete) when ready.
  {
    slug: "open-source-lab",
    title: { fa: "آزمایشگاه متن‌باز", en: "Open-source lab" },
    category: { fa: "متن‌باز", en: "Open source" },
    description: {
      fa: "ابزارها و آزمایش‌های کوچکی که متن‌باز منتشر می‌کنیم؛ از ابزارهای شبکه تا اسکریپت‌های کاربردی روزمره.",
      en: "Small tools and experiments we publish as open source, from network utilities to everyday scripts.",
    },
    tags: ["Open Source", "GitHub"],
    href: "https://github.com/odriew3j",
    year: "2026",
  },
  // PLACEHOLDER: replace with a real project (or delete) when ready.
  {
    slug: "next-product",
    title: { fa: "محصول بعدی ODView", en: "The next ODView product" },
    category: { fa: "در دست ساخت", en: "In the making" },
    description: {
      fa: "روی ایده بعدی کار می‌کنیم. وقتی آماده شد، اول همین‌جا و در وبلاگ معرفی‌اش می‌کنیم.",
      en: "We are working on the next idea. When it is ready, we will introduce it here and on the blog first.",
    },
    tags: ["Coming soon"],
    year: "2027",
  },
];

/**
 * Blog posts.
 * To add a post: append an item with a unique slug — the list page and
 * /blog/[slug] are generated from this array at build time.
 * Body paragraphs are plain strings (one string per paragraph).
 */
export type Post = {
  slug: string;
  date: string; // ISO date
  title: Localized;
  excerpt: Localized;
  body: { fa: string[]; en: string[] };
};

export const posts: Post[] = [
  {
    slug: "introducing-odview",
    date: "2026-12-29",
    title: {
      fa: "ODView را معرفی می‌کنیم",
      en: "Introducing ODView",
    },
    excerpt: {
      fa: "چرا یک استودیوی کوچک ساختیم، قرار است چه بسازیم و این سایت چه نقشی در آن دارد.",
      en: "Why we started a small studio, what we plan to build, and what this site is for.",
    },
    body: {
      fa: [
        "ODView یعنی Original Digital View؛ نامی برای کارهایی که تا امروز پراکنده انجام می‌دادیم: پروژه دانشگاهی، کار فریلنسری و ایده‌های شخصی. از امروز همه این‌ها زیر یک سقف جمع می‌شوند تا هم هویت مشخصی داشته باشند، هم مسیر رشدشان روشن باشد.",
        "تمرکز ما روی محصول‌های ساده و کاربردی است: اپلیکیشن وب و موبایل، ابزارهای ارتباطی و پروژه‌های متن‌باز. اولین محصولمان میت‌پی است؛ ابزار جلسه آنلاینی که از یک پروژه درسی شروع شد و حالا برای انتشار عمومی آماده می‌شود.",
        "این سایت خانه ODView است: کارها، وبلاگ، صفحه محصول‌ها و راه تماس. اگر دوست دارید در این مسیر همراه ما باشید — به‌عنوان کاربر، همکار یا مشتری — از طریق support@odview.ir در تماس باشید.",
      ],
      en: [
        "ODView stands for Original Digital View — a name for work that used to be scattered: university projects, freelance jobs, and personal ideas. From now on they live under one roof, with a clear identity and a clear path to grow.",
        "Our focus is simple, useful products: web and mobile apps, communication tools, and open-source projects. Our first product is Meet-P, an online meeting tool that started as a course project and is now being prepared for public release.",
        "This site is ODView's home: works, blog, product pages, and a way to reach us. If you would like to join this path — as a user, collaborator, or client — write to support@odview.ir.",
      ],
    },
  },
  {
    slug: "building-meet-p",
    date: "2026-12-28",
    title: {
      fa: "ساختن میت‌پی برای درس شبکه‌های کامپیوتری",
      en: "Building Meet-P for a computer networks course",
    },
    excerpt: {
      fa: "چطور یک تکلیف دانشگاهی به جلسه تصویری واقعی تبدیل شد؛ از پروتکل و WebSocket تا رله رسانه روی سرور.",
      en: "How a university assignment became a real video meeting tool — protocol design, WebSockets, and relaying media through a server.",
    },
    body: {
      fa: [
        "میت‌پی برای درس شبکه‌های کامپیوتری ساخته شد، با یک شرط مهم: همه ترافیک، از جمله صدا و تصویر، باید از سروری رد شود که خودمان نوشته‌ایم. نه STUN و TURN، نه اتصال مستقیم همتا‌به‌همتا؛ هر کاربر فقط یک اتصال TCP به سرور باز می‌کند و سرور پیام‌ها و رسانه را برای بقیه اتاق بازپخش می‌کند.",
        "نتیجه یک پروتکل ساده شد: پیام‌های کنترلی و چت به‌صورت JSON روی WebSocket، و رسانه به‌صورت فریم‌های باینری — تصویر JPEG و صدای PCM. این انتخاب‌ها آگاهانه ساده‌اند تا رفتار شبکه قابل مشاهده و اندازه‌گیری باشد؛ از تحلیل ترافیک با Wireshark تا تست در شبکه خراب و اندازه‌گیری پهنای باند.",
        "حالا میت‌پی یک اپ اندروید و نسخه وب دارد که با هم کار می‌کنند و در meet.odview.ir در دسترس است. قدم بعدی، انتشار اپ در کافه‌بازار و مایکت و آماده‌کردن زیرساخت برای کاربر واقعی است.",
      ],
      en: [
        "Meet-P was built for a computer networks course, with one important constraint: all traffic, including audio and video, must go through a server we wrote ourselves. No STUN/TURN, no direct peer-to-peer — every client opens a single TCP connection to the server, and the server relays messages and media to the rest of the room.",
        "The result is a deliberately simple protocol: control messages and chat as JSON over WebSocket, media as binary frames — JPEG video and PCM audio. These choices keep network behavior observable and measurable, from Wireshark traffic analysis to bad-network tests and bandwidth measurements.",
        "Meet-P now has an Android app and a web version that work together, live at meet.odview.ir. The next step is publishing the app on Cafe Bazaar and Myket and preparing the infrastructure for real users.",
      ],
    },
  },
  {
    slug: "publishing-on-iranian-stores",
    date: "2026-12-27",
    title: {
      fa: "چرا در مارکت‌های ایرانی منتشر می‌کنیم؟",
      en: "Why we publish on Iranian app stores",
    },
    excerpt: {
      fa: "کافه‌بازار و مایکت برای کاربر ایرانی در دسترس‌ترند؛ درباره مسیر انتشار میت‌پی و چیزهایی که یاد گرفتیم.",
      en: "Cafe Bazaar and Myket are simply more reachable for Iranian users — notes on Meet-P's path to release.",
    },
    body: {
      fa: [
        "برای کاربر ایرانی، کافه‌بازار و مایکت راه اصلی نصب اپ هستند. اگر محصولی برای این کاربر می‌سازیم، باید همان‌جا منتشرش کنیم؛ با توضیح فارسی، اسکرین‌شات واقعی و پشتیبانی‌ای که جواب بدهد.",
        "مسیر انتشار فقط آپلود APK نیست: امضای درست نسخه انتشار، آیکون و گرافیک استور، صفحه حریم خصوصی آنلاین و ایمیل پشتیبانی سالم، همه بخشی از کارند. ما این چک‌لیست را برای میت‌پی قدم‌به‌قدم انجام می‌دهیم و تجربه‌اش را همین‌جا می‌نویسیم.",
        "لینک دانلود مستقیم اپ اندروید میت‌پی (نسخه ۱٫۰٫۰) در صفحه محصول قرار گرفته و نسخه وب هم در meet.odview.ir آماده استفاده است.",
      ],
      en: [
        "For Iranian users, Cafe Bazaar and Myket are the main way to install apps. If we build for those users, that is where we should publish — with Persian descriptions, real screenshots, and support that actually answers.",
        "Publishing is more than uploading an APK: proper release signing, store icon and graphics, an online privacy page, and a working support email are all part of the job. We are walking that checklist for Meet-P step by step and writing down what we learn here.",
        "The direct download for the Meet-P Android app (version 1.0.0) is now on the product page, and the web version at meet.odview.ir is ready to use.",
      ],
    },
  },
];

export function formatDate(iso: string, lang: "fa" | "en"): string {
  const d = new Date(iso + "T00:00:00Z");
  try {
    return new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : "en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(d);
  } catch {
    return iso;
  }
}
