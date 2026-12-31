"use client";

import Link from "next/link";
import { Section } from "@/components/chrome";
import { formatDate, posts } from "@/lib/content";
import { t, useLang } from "@/lib/i18n";

export default function PostView({ slug }: { slug: string }) {
  const { s, lang, href } = useLang();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return null;

  return (
    <Section>
      <article className="rise mx-auto max-w-3xl">
        <Link
          href={href("/blog")}
          className="font-bold text-brand-600 hover:underline dark:text-brand-400"
        >
          → {s(t.blog.back)}
        </Link>
        <time
          className="mt-8 block text-sm text-slate-500 dark:text-slate-400"
          dateTime={post.date}
        >
          {formatDate(post.date, lang)}
        </time>
        <h1 className="mt-3 text-3xl font-extrabold leading-snug tracking-tight text-navy-900 dark:text-white sm:text-4xl sm:leading-snug">
          {s(post.title)}
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          {s(post.excerpt)}
        </p>
        <hr className="my-8 border-slate-200 dark:border-white/10" />
        <div className="space-y-6 text-[17px] leading-9 text-slate-700 dark:text-slate-200">
          {post.body[lang].map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </article>
    </Section>
  );
}
