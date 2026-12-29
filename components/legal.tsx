"use client";

import { Section } from "@/components/chrome";
import { useLang, type Localized } from "@/lib/i18n";

export type LegalSection = { heading: Localized; body: Localized[] };

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: Localized;
  updated: Localized;
  intro: Localized;
  sections: LegalSection[];
}) {
  const { s } = useLang();
  return (
    <Section>
      <article className="rise mx-auto max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight text-navy-900 dark:text-white">
          {s(title)}
        </h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{s(updated)}</p>
        <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
          {s(intro)}
        </p>
        {sections.map((sec) => (
          <section key={sec.heading.en} className="mt-10">
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 dark:text-white">
              {s(sec.heading)}
            </h2>
            {sec.body.map((para, i) => (
              <p
                key={i}
                className="mt-3 leading-8 text-slate-600 dark:text-slate-300"
              >
                {s(para)}
              </p>
            ))}
          </section>
        ))}
      </article>
    </Section>
  );
}
