"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { langFromPath, pathInLang, t, useLang } from "@/lib/i18n";

const NAV = [
  { href: "/meet-p", label: t.nav.meetp },
  { href: "/works", label: t.nav.works },
  { href: "/blog", label: t.nav.blog },
  { href: "/about", label: t.nav.about },
];

function Logo() {
  const { href } = useLang();
  return (
    <Link href={href("/")} className="flex items-center gap-2.5" aria-label="ODView — home">
      {/* Icon works in both themes; wordmark text avoids the white-bg clash in dark mode */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/icon.jpg"
        alt=""
        width={36}
        height={36}
        className="h-9 w-9 rounded-[10px]"
      />
      <span className="ltr text-xl font-extrabold tracking-tight text-navy-900 dark:text-white">
        od<span className="text-brand-600 dark:text-brand-400">v</span>iew
      </span>
    </Link>
  );
}

function ThemeToggle() {
  const { s } = useLang();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("odview-theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={s(t.nav.toggleTheme)}
      aria-pressed={dark}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy-900 transition hover:border-brand-500 hover:text-brand-600 dark:border-white/15 dark:text-white dark:hover:text-brand-400"
    >
      {dark ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />
        </svg>
      )}
    </button>
  );
}

function LangToggle() {
  const { lang, setLang, s } = useLang();
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const toggle = () => {
    const next = lang === "fa" ? "en" : "fa";
    setLang(next);
    router.push(pathInLang(pathname, next));
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={s(t.nav.toggleLang)}
      className="flex h-10 items-center rounded-full border border-slate-200 px-3.5 text-sm font-bold text-navy-900 transition hover:border-brand-500 hover:text-brand-600 dark:border-white/15 dark:text-white dark:hover:text-brand-400"
    >
      {lang === "fa" ? "EN" : "فا"}
    </button>
  );
}

export function Header() {
  const { s, href } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const barePath = langFromPath(pathname ?? "")
    ? (pathname ?? "").replace(/^\/(fa|en)/, "") || "/"
    : pathname;
  const linkCls = (href: string) =>
    `rounded-full px-3.5 py-2 text-[15px] font-medium transition ${
      barePath?.startsWith(href)
        ? "text-brand-600 dark:text-brand-400"
        : "text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur dark:border-white/10 dark:bg-navy-950/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={href(item.href)} className={linkCls(item.href)}>
              {s(item.label)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
          <a
            href="https://meet.odview.ir"
            className="hidden rounded-full bg-brand-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 sm:block"
          >
            {s(t.nav.startMeeting)}
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy-900 dark:border-white/15 dark:text-white md:hidden"
            aria-label={open ? s(t.nav.closeMenu) : s(t.nav.menu)}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav
          className="border-t border-slate-200/70 px-4 py-3 dark:border-white/10 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col">
            {NAV.map((item) => (
              <Link key={item.href} href={href(item.href)} className={linkCls(item.href)}>
                {s(item.label)}
              </Link>
            ))}
            <a
              href="https://meet.odview.ir"
              className="mt-2 rounded-full bg-brand-600 px-4 py-2.5 text-center text-sm font-bold text-white"
            >
              {s(t.nav.startMeeting)}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { s, href } = useLang();
  const col = "flex flex-col gap-2.5 text-[15px]";
  const head = "mb-1 text-sm font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500";
  const link = "text-slate-600 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400";

  return (
    <footer className="border-t border-slate-200/70 bg-slate-50 dark:border-white/10 dark:bg-navy-900">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs leading-7 text-slate-600 dark:text-slate-300">
            {s(t.footer.tagline)}
          </p>
          <a href="mailto:support@odview.ir" className="ltr mt-3 inline-block font-medium text-brand-600 hover:underline dark:text-brand-400">
            support@odview.ir
          </a>
        </div>
        <div className={col}>
          <span className={head}>{s(t.footer.product)}</span>
          <Link href={href("/meet-p")} className={link}>{s(t.nav.meetp)}</Link>
          <a href="https://meet.odview.ir" className={link}>{s(t.nav.startMeeting)}</a>
          <Link href={href("/works")} className={link}>{s(t.nav.works)}</Link>
        </div>
        <div className={col}>
          <span className={head}>{s(t.footer.studio)}</span>
          <Link href={href("/about")} className={link}>{s(t.nav.about)}</Link>
          <Link href={href("/blog")} className={link}>{s(t.nav.blog)}</Link>
          <a href="https://github.com/odriew3j" target="_blank" rel="noreferrer" className={link}>
            GitHub
          </a>
        </div>
        <div className={col}>
          <span className={head}>{s(t.footer.legal)}</span>
          <Link href={href("/privacy")} className={link}>{s(t.footer.privacy)}</Link>
          <Link href={href("/terms")} className={link}>{s(t.footer.terms)}</Link>
          <a href="mailto:support@odview.ir" className={link}>{s(t.footer.support)}</a>
        </div>
      </div>
      <div className="border-t border-slate-200/70 dark:border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-slate-500 dark:text-slate-400 sm:px-6">
          {s(t.footer.rights)}
        </p>
      </div>
    </footer>
  );
}

/* ---------- Shared building blocks ---------- */

export function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-sm font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
      {children}
    </p>
  );
}

export function PageTitle({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="rise max-w-3xl">
      <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-navy-900 dark:text-white sm:text-5xl">
        {title}
      </h1>
      {lead && (
        <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">{lead}</p>
      )}
    </div>
  );
}

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 font-bold text-white shadow-md shadow-brand-600/25 transition hover:bg-brand-700";
export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-6 py-3.5 font-bold text-navy-900 transition hover:border-brand-500 hover:text-brand-600 dark:border-white/20 dark:text-white dark:hover:text-brand-400";
export const card =
  "rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-navy-800/60 sm:p-7";
