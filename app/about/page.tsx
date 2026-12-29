"use client";

import { PageTitle, Section, card } from "@/components/chrome";
import { t, useLang } from "@/lib/i18n";

export default function About() {
  const { s } = useLang();

  return (
    <Section>
      <PageTitle title={s(t.about.title)} lead={s(t.about.lead)} />

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 dark:text-white">
            {s(t.about.storyTitle)}
          </h2>
          {t.about.story.map((para, i) => (
            <p key={i} className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
              {s(para)}
            </p>
          ))}
          {/* Wordmark on a white chip so it works in both themes */}
          <div className="mt-8 inline-block rounded-3xl bg-white p-5 shadow-md ring-1 ring-slate-200/80 dark:ring-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.jpg"
              alt="ODView — Original Digital View"
              width={2048}
              height={718}
              className="h-auto w-56"
            />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 dark:text-white">
            {s(t.about.valuesTitle)}
          </h2>
          <div className="mt-6 space-y-4">
            {t.about.values.map((v) => (
              <article key={v.title.en} className={card}>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                  {s(v.title)}
                </h3>
                <p className="mt-1.5 leading-7 text-slate-600 dark:text-slate-300">
                  {s(v.body)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <h2 className="mt-16 text-2xl font-extrabold tracking-tight text-navy-900 dark:text-white">
        {s(t.about.teamTitle)}
      </h2>
      <p className="mt-3 max-w-3xl leading-8 text-slate-600 dark:text-slate-300">
        {s(t.about.teamBody)}
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article className={card}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/icon.jpg"
            alt=""
            width={512}
            height={512}
            className="h-16 w-16 rounded-2xl"
          />
          <h3 className="ltr mt-4 text-lg font-bold text-navy-900 dark:text-white">
            ODView
          </h3>
          <p className="text-sm font-bold text-brand-600 dark:text-brand-400">
            {s(t.about.founderRole)}
          </p>
          <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">
            {s(t.about.founderBio)}
          </p>
        </article>
        <article className={`${card} border-dashed`}>
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 text-2xl text-slate-400 dark:border-white/20">
            +
          </div>
          <h3 className="mt-4 text-lg font-bold text-navy-900 dark:text-white">
            {s(t.about.openSeat)}
          </h3>
          <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">
            {s(t.about.openSeatBio)}
          </p>
        </article>
      </div>

      <div className="mt-16 rounded-[2rem] bg-slate-50 px-6 py-10 text-center dark:bg-navy-800/60 sm:px-12">
        <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          {s(t.about.contactTitle)}
        </h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">{s(t.about.contactBody)}</p>
        <a
          href="mailto:support@odview.ir"
          className="ltr mt-4 inline-block text-lg font-bold text-brand-600 hover:underline dark:text-brand-400"
        >
          support@odview.ir
        </a>
      </div>
    </Section>
  );
}
