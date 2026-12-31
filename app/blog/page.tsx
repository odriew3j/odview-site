"use client";

import Link from "next/link";
import { PageTitle, Section, card } from "@/components/chrome";
import { formatDate, posts } from "@/lib/content";
import { t, useLang } from "@/lib/i18n";

export default function Blog() {
  const { s, lang, href } = useLang();

  return (
    <Section>
      <PageTitle title={s(t.blog.title)} lead={s(t.blog.lead)} />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <article key={p.slug} className={`${card} flex flex-col`}>
            <time className="text-sm text-slate-500 dark:text-slate-400" dateTime={p.date}>
              {formatDate(p.date, lang)}
            </time>
            <h2 className="mt-2 text-xl font-bold leading-8 text-navy-900 dark:text-white">
              <Link
                href={href(`/blog/${p.slug}`)}
                className="hover:text-brand-600 dark:hover:text-brand-400"
              >
                {s(p.title)}
              </Link>
            </h2>
            <p className="mt-2 flex-1 leading-7 text-slate-600 dark:text-slate-300">
              {s(p.excerpt)}
            </p>
            <Link
              href={href(`/blog/${p.slug}`)}
              className="mt-4 font-bold text-brand-600 hover:underline dark:text-brand-400"
            >
              {s(t.blog.readMore)}
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}
