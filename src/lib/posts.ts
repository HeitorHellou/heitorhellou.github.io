import fs from "node:fs";
import path from "node:path";
import type { Domain } from "./domain";
import { parsePost, type ParsedPost, type PostMeta } from "./frontmatter";
import { renderMarkdown } from "./markdown";

export type PostSummary = PostMeta & { slug: string };

export type Post = PostSummary & { html: string };

const contentRoot = path.join(process.cwd(), "content");

function readPost(domain: Domain, slug: string): ParsedPost {
  const filePath = path.join(contentRoot, domain, `${slug}.md`);
  return parsePost(fs.readFileSync(filePath, "utf8"), `${domain}/${slug}.md`);
}

function byNewestFirst(a: PostSummary, b: PostSummary): number {
  return b.date.localeCompare(a.date);
}

export function getSlugs(domain: Domain): string[] {
  const domainRoot = path.join(contentRoot, domain);
  if (!fs.existsSync(domainRoot)) {
    return [];
  }
  return fs
    .readdirSync(domainRoot)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getAllPosts(domain: Domain): PostSummary[] {
  return getSlugs(domain)
    .map((slug) => ({ slug, ...readPost(domain, slug).meta }))
    .sort(byNewestFirst);
}

export async function getPost(domain: Domain, slug: string): Promise<Post> {
  const { meta, body } = readPost(domain, slug);
  return { slug, ...meta, html: await renderMarkdown(body) };
}
