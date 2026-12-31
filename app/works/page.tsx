"use client";

import Link from "next/link";
import { PageTitle, Section, card } from "@/components/chrome";
import { works } from "@/lib/content";
import { t, useLang } from "@/lib/i18n";

export default function Works() {
  const { s, href } = useLang();

  return (
    <Section>
      <PageTitle title={s(t.works.title)} lead={s(t.works.lead)} />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {works.map((w) => (
          <article key={w.slug} className={`${card} flex flex-col`}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-brand-600 dark:text-brand-400">
                {s(w.category)}
              </p>
              <span className="ltr text-sm text-slate-400">{w.year}</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-navy-900 dark:text-white">
              {s(w.title)}
            </h2>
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
            {w.href &&
              (w.href.startsWith("http") ? (
                <a
                  href={href(w.href)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 font-bold text-brand-600 hover:underline dark:text-brand-400"
                >
                  {s(t.works.visit)} ←
                </a>
              ) : (
                <Link
                  href={href(w.href)}
                  className="mt-5 font-bold text-brand-600 hover:underline dark:text-brand-400"
                >
                  {s(t.works.visit)} ←
                </Link>
              ))}
          </article>
        ))}
      </div>
    </Section>
  );
}
