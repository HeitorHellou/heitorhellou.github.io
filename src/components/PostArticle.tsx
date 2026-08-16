import type { Post } from "@/lib/posts";
import { formatDate } from "@/lib/format-date";
import { jetbrainsMono, quattro } from "@/app/fonts";

type PostArticleProps = {
  post: Post;
};

export function PostArticle({ post }: PostArticleProps) {
  return (
    <article>
      <header className="mb-8">
        <h1
          className={`${jetbrainsMono.className} text-3xl font-semibold tracking-tight`}
        >
          {post.title}
        </h1>
        <time
          dateTime={post.date}
          className="mt-2 block text-sm text-zinc-500 dark:text-zinc-400"
        >
          {formatDate(post.date)}
        </time>
      </header>
      <div
        className={`${quattro.className} prose prose-zinc dark:prose-invert`}
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </article>
  );
}
