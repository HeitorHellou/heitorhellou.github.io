import type { Metadata } from "next";
import { PostArticle } from "@/components/PostArticle";
import { getPost, getSlugs } from "@/lib/posts";

type EssayPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getSlugs("essays").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EssayPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost("essays", slug);
  return { title: post.title, description: post.description };
}

export default async function EssayPage({ params }: EssayPageProps) {
  const { slug } = await params;
  return <PostArticle post={await getPost("essays", slug)} />;
}
