import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer, Header } from "@/components/chrome";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://odview.ir"),
  title: {
    default: "ODView — Original Digital View",
    template: "%s | ODView",
  },
  description:
    "ODView is a software studio building web, mobile and online meeting products. استودیوی نرم‌افزاری ODView؛ سازنده میت‌پی و محصول‌های وب و موبایل.",
  alternates: { canonical: "https://odview.ir" },
  icons: {
    icon: "/icon.jpg",
    apple: "/icon.jpg",
  },
  openGraph: {
    type: "website",
    siteName: "ODView",
    title: "ODView — Original Digital View",
    description:
      "A software studio building web, mobile and online meeting products — including Meet-P.",
    url: "https://odview.ir",
    locale: "fa_IR",
    alternateLocale: ["en_US"],
    images: [{ url: "/logo.jpg", width: 2048, height: 718, alt: "ODView" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ODView — Original Digital View",
    description:
      "A software studio building web, mobile and online meeting products — including Meet-P.",
    images: ["/logo.jpg"],
  },
};

// Runs before paint: applies saved language + theme to avoid flashes.
const initScript = `(function(){try{
var seg=location.pathname.split('/').filter(Boolean)[0];
var l=(seg==='fa'||seg==='en')?seg:localStorage.getItem('odview-lang');
if(l!=='fa'&&l!=='en')l='fa';
if(seg==='fa'||seg==='en')localStorage.setItem('odview-lang',l);
document.documentElement.lang=l;
document.documentElement.dir=l==='fa'?'rtl':'ltr';
var th=localStorage.getItem('odview-theme');
if(th==='dark'||(th!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches)){
document.documentElement.classList.add('dark');}
}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
        />
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body className="min-h-screen bg-white text-slate-800 antialiased dark:bg-navy-950 dark:text-slate-200">
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
