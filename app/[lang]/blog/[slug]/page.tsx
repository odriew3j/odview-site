import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { posts } from "@/lib/content";
import PostView from "../../../blog/[slug]/post-view";

export function generateStaticParams() {
  return ["fa", "en"].flatMap((lang) =>
    posts.map((p) => ({ lang, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title.en, description: post.excerpt.en };
}

export default async function LocalizedPost({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { slug } = await params;
  if (!posts.some((p) => p.slug === slug)) notFound();
  return <PostView slug={slug} />;
}
