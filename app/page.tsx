"use client";

import Link from "next/link";
import {
  Eyebrow,
  Section,
  btnGhost,
  btnPrimary,
  card,
} from "@/components/chrome";
import { formatDate, posts, works } from "@/lib/content";
import { t, useLang } from "@/lib/i18n";

export default function Home() {
  const { s, lang, href } = useLang();
  const featuredWorks = works.filter((w) => w.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_80%_-10%,rgba(59,47,240,0.14),transparent),radial-gradient(40rem_24rem_at_10%_110%,rgba(59,47,240,0.10),transparent)] dark:bg-[radial-gradient(60rem_30rem_at_80%_-10%,rgba(109,99,255,0.22),transparent),radial-gradient(40rem_24rem_at_10%_110%,rgba(109,99,255,0.14),transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
          <div className="rise max-w-3xl">
            <Eyebrow>{s(t.home.eyebrow)}</Eyebrow>
            <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-navy-900 dark:text-white sm:text-6xl sm:leading-[1.1]">
              {s(t.home.heroTitle)}
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl sm:leading-9">
              {s(t.home.heroBody)}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={href("/meet-p")} className={btnPrimary}>
                {s(t.home.heroPrimary)}
              </Link>
              <Link href={href("/works")} className={btnGhost}>
                {s(t.home.heroSecondary)}
              </Link>
            </div>
          </div>

          {/* Wordmark on a white chip so it works in both themes */}
          <div className="rise rise-2 mt-14 inline-block rounded-3xl bg-white p-5 shadow-lg shadow-navy-900/5 ring-1 ring-slate-200/80 dark:ring-white/10 sm:p-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.jpg"
              alt="ODView — Original Digital View"
              width={2048}
              height={718}
              className="h-auto w-64 sm:w-80"
            />
          </div>
        </div>
      </section>

      {/* What we do */}
      <Section>
        <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          {s(t.home.whatTitle)}
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {t.home.what.map((item) => (
            <article key={item.title.en} className={card}>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-600 dark:bg-brand-400/15 dark:text-brand-400">
                <span className="h-2.5 w-2.5 rounded-full bg-current" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                {s(item.title)}
              </h3>
              <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">
                {s(item.body)}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Featured product */}
      <section className="bg-navy-900 text-white dark:bg-navy-800/50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Eyebrow>{s(t.home.featuredEyebrow)}</Eyebrow>
            <h2 className="text-3xl font-extrabold leading-snug tracking-tight sm:text-4xl">
              {s(t.home.featuredTitle)}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">
              {s(t.home.featuredBody)}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://meet.odview.ir" className={btnPrimary}>
                {s(t.home.featuredCta)}
              </a>
              <a
                href="/meet-p.apk"
                download
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 font-bold text-white transition hover:border-brand-400 hover:text-brand-400"
              >
                {s(t.meetp.androidDownload)} · {s(t.meetp.androidVersion)}
              </a>
              <Link
                href={href("/meet-p")}
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 font-bold text-white transition hover:border-brand-400 hover:text-brand-400"
              >
                {s(t.home.featuredMore)}
              </Link>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="grid grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-white/5 p-4"
          >
            {["🎥", "🎙️", "💬", "🖥️"].map((icon) => (
              <div
                key={icon}
                className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-navy-800 text-4xl dark:bg-navy-900"
              >
                {icon}
              </div>
            ))}
            <p className="ltr col-span-2 text-center text-sm font-medium text-slate-400">
              meet.odview.ir
            </p>
          </div>
        </div>
      </section>

      {/* Selected works */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white">
            {s(t.home.worksTitle)}
          </h2>
          <Link
            href={href("/works")}
            className="font-bold text-brand-600 hover:underline dark:text-brand-400"
          >
            {s(t.home.worksMore)} ←
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featuredWorks.map((w) => (
            <article key={w.slug} className={`${card} flex flex-col`}>
              <p className="text-sm font-bold text-brand-600 dark:text-brand-400">
                {s(w.category)}
              </p>
              <h3 className="mt-2 text-xl font-bold text-navy-900 dark:text-white">
                {s(w.title)}
              </h3>
              <p className="mt-2 flex-1 leading-7 text-slate-600 dark:text-slate-300">
                {s(w.description)}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {w.tags.map((tag) => (
                  <span
                    key={tag}
                    className="ltr rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Blog preview */}
      <Section className="pt-0 sm:pt-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white">
            {s(t.home.blogTitle)}
          </h2>
          <Link
            href={href("/blog")}
            className="font-bold text-brand-600 hover:underline dark:text-brand-400"
          >
            {s(t.home.blogMore)} ←
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.slug} className={`${card} flex flex-col`}>
              <time className="text-sm text-slate-500 dark:text-slate-400" dateTime={p.date}>
                {formatDate(p.date, lang)}
              </time>
              <h3 className="mt-2 text-lg font-bold leading-7 text-navy-900 dark:text-white">
                <Link href={href(`/blog/${p.slug}`)} className="hover:text-brand-600 dark:hover:text-brand-400">
                  {s(p.title)}
                </Link>
              </h3>
              <p className="mt-2 flex-1 leading-7 text-slate-600 dark:text-slate-300">
                {s(p.excerpt)}
              </p>
              <Link
                href={href(`/blog/${p.slug}`)}
                className="mt-4 font-bold text-brand-600 hover:underline dark:text-brand-400"
              >
                {s(t.home.readMore)}
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* Contact CTA */}
      <Section className="pt-0 sm:pt-0">
        <div className="rounded-[2rem] bg-gradient-to-l from-brand-700 to-brand-500 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-3xl font-extrabold tracking-tight">{s(t.home.ctaTitle)}</h2>
          <p className="mx-auto mt-3 max-w-xl leading-8 text-white/85">{s(t.home.ctaBody)}</p>
          <a
            href="mailto:support@odview.ir"
            className="ltr mt-7 inline-block rounded-full bg-white px-7 py-3.5 font-bold text-brand-700 shadow-md transition hover:bg-slate-100"
          >
            support@odview.ir
          </a>
        </div>
      </Section>
    </>
  );
}
