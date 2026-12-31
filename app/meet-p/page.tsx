"use client";

import Link from "next/link";
import { Eyebrow, Section, btnPrimary, card } from "@/components/chrome";
import { t, useLang } from "@/lib/i18n";

export default function MeetP() {
  const { s, lang, href } = useLang();

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_26rem_at_85%_-10%,rgba(59,47,240,0.14),transparent)] dark:bg-[radial-gradient(50rem_26rem_at_85%_-10%,rgba(109,99,255,0.20),transparent)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 sm:pt-20">
          <div className="rise max-w-3xl">
            <Eyebrow>{s(t.meetp.eyebrow)}</Eyebrow>
            <h1 className="text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-6xl">
              {s(t.meetp.title)}
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl sm:leading-9">
              {s(t.meetp.lead)}
            </p>
            <div className="mt-9">
              <a href="https://meet.odview.ir" className={`${btnPrimary} text-lg`}>
                {s(t.meetp.start)}
              </a>
              <p className="ltr mt-3 text-sm text-slate-500 dark:text-slate-400">
                meet.odview.ir
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section className="pt-2 sm:pt-2">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          {s(t.meetp.featuresTitle)}
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.meetp.features.map((f) => (
            <article key={f.title.en} className={card}>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-600 dark:bg-brand-400/15 dark:text-brand-400">
                <span className="h-2.5 w-2.5 rounded-full bg-current" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 dark:text-white">{s(f.title)}</h3>
              <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{s(f.body)}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white">
              {s(t.meetp.howTitle)}
            </h2>
            <ol className="mt-7 space-y-5">
              {t.meetp.steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 font-bold text-white">
                    {(i + 1).toLocaleString(lang === "fa" ? "fa-IR" : "en-US")}
                  </span>
                  <p className="pt-1.5 leading-7 text-slate-600 dark:text-slate-300">
                    {s(step)}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-7 leading-7 text-slate-600 dark:text-slate-300">
              <Link href={href("/privacy")} className="font-bold text-brand-600 hover:underline dark:text-brand-400">
                {s(t.meetp.privacyNote)}
              </Link>
            </p>
          </div>

          <div className={`${card} h-fit`}>
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 dark:text-white">
              {s(t.meetp.downloadTitle)}
            </h2>
            <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
              {s(t.meetp.downloadBody)}
            </p>
            <div className="mt-6 space-y-3">
              <a
                href="https://meet.odview.ir"
                className="flex items-center justify-between rounded-2xl bg-brand-600 px-5 py-4 font-bold text-white transition hover:bg-brand-700"
              >
                <span>{s(t.meetp.webVersion)}</span>
                <span className="rounded-full bg-white/20 px-3 py-1 text-sm">
                  {s(t.meetp.availableNow)}
                </span>
              </a>
              <a
                href="/meet-p.apk"
                download
                className="flex items-center justify-between rounded-2xl border-2 border-brand-600 px-5 py-4 font-bold text-brand-700 transition hover:bg-brand-600 hover:text-white dark:border-brand-400 dark:text-brand-400 dark:hover:bg-brand-400 dark:hover:text-navy-900"
              >
                <span>{s(t.meetp.androidDownload)}</span>
                <span className="rounded-full bg-brand-600/10 px-3 py-1 text-sm dark:bg-brand-400/15">
                  {s(t.meetp.androidVersion)}
                </span>
              </a>
              {[t.meetp.bazaar, t.meetp.myket].map((store) => (
                <div
                  key={store.en}
                  aria-disabled="true"
                  className="flex items-center justify-between rounded-2xl border border-dashed border-slate-300 px-5 py-4 font-bold text-slate-500 dark:border-white/20 dark:text-slate-400"
                >
                  <span>{s(store)}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm dark:bg-white/10">
                    {s(t.meetp.comingSoon)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
