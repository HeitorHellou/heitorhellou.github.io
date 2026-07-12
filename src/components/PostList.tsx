import Link from "next/link";
import type { Domain } from "@/lib/domain";
import type { PostSummary } from "@/lib/posts";
import { formatDate } from "@/lib/format-date";

type PostListProps = {
  domain: Domain;
  posts: PostSummary[];
};

export function PostList({ domain, posts }: PostListProps) {
  return (
    <ul className="flex flex-col gap-8">
      {posts.map((post) => (
        <li key={post.slug}>
          <article>
            <h2 className="text-lg font-medium">
              <Link
                href={`/${domain}/${post.slug}/`}
                className="hover:underline"
              >
                {post.title}
              </Link>
            </h2>
            <time
              dateTime={post.date}
              className="text-sm text-zinc-500 dark:text-zinc-400"
            >
              {formatDate(post.date)}
            </time>
            <p className="mt-1 text-zinc-600 dark:text-zinc-300">
              {post.description}
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}
