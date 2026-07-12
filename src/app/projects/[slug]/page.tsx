import type { Metadata } from "next";
import { PostArticle } from "@/components/PostArticle";
import { getPost, getSlugs } from "@/lib/posts";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getSlugs("projects").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost("projects", slug);
  return { title: post.title, description: post.description };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  return <PostArticle post={await getPost("projects", slug)} />;
}
