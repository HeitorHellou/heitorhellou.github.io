import fs from "node:fs";
import path from "node:path";
import { parsePage, type PageMeta } from "./frontmatter";
import { renderMarkdown } from "./markdown";

export type Page = PageMeta & { html: string };

const contentRoot = path.join(process.cwd(), "content");

export async function getPage(slug: string): Promise<Page> {
  const filePath = path.join(contentRoot, `${slug}.md`);
  const { meta, body } = parsePage(
    fs.readFileSync(filePath, "utf8"),
    `${slug}.md`,
  );
  return { ...meta, html: await renderMarkdown(body) };
}
