import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { posts } from "@/lib/content";
import PostView from "./post-view";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title.en,
    description: post.excerpt.en,
    alternates: { canonical: `https://odview.ir/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title.en,
      description: post.excerpt.en,
      url: `https://odview.ir/blog/${slug}`,
      publishedTime: post.date,
    },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return <PostView slug={slug} />;
}
