import type { Metadata } from "next";
import { getPage } from "@/lib/pages";
import { hasResume, resumeHref } from "@/lib/resume";
import { jetbrainsMono, quattro } from "@/app/fonts";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("about");
  return { title: page.title, description: page.description };
}

export default async function AboutPage() {
  const page = await getPage("about");
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4">
        <h1
          className={`${jetbrainsMono.className} text-3xl font-semibold tracking-tight`}
        >
          {page.title}
        </h1>
        {hasResume() && (
          <a
            href={resumeHref}
            download
            className="self-start rounded border border-zinc-300 px-3 py-1 text-sm hover:border-zinc-500 dark:border-zinc-700 dark:hover:border-zinc-400"
          >
            Download résumé (PDF)
          </a>
        )}
      </header>
      <div
        className={`${quattro.className} prose prose-zinc dark:prose-invert`}
        dangerouslySetInnerHTML={{ __html: page.html }}
      />
    </div>
  );
}
