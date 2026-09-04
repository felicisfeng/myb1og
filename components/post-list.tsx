import Link from "next/link";
import { getPostPath, type PostMeta } from "@/lib/posts";

type PostListProps = {
  posts: PostMeta[];
};

export function PostList({ posts }: PostListProps) {
  return (
    <ol className="space-y-12 sm:space-y-14">
      {posts.map((post, index) => (
        <li key={post.slug} className="grid gap-5 border-t border-paper-line pt-8 sm:grid-cols-[5rem_1fr_9rem] dark:border-night-line">
            <span className="text-sm leading-8 text-paper-soft dark:text-night-soft">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <Link href={getPostPath(post.slug)} className="group">
                <h3 className="text-balance text-2xl font-normal leading-snug text-paper-ink transition-colors duration-300 ease-quiet group-hover:text-signal sm:text-3xl dark:text-night-ink dark:group-hover:text-signal-soft">
                  {post.title}
                </h3>
              </Link>
              <p className="mt-4 max-w-measure text-base leading-8 text-paper-soft dark:text-night-soft">
                {post.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-paper-soft dark:text-night-soft">
                <span>{post.category} · {post.readingTime} · {post.lang === "en" ? "EN" : "中文"}</span>
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tags/${encodeURIComponent(tag)}`}
                    className="underline-offset-4 transition-colors duration-300 ease-quiet hover:text-paper-ink hover:underline dark:hover:text-night-ink"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
            <time dateTime={post.date} className="text-sm leading-8 text-paper-soft dark:text-night-soft sm:text-right">
              {post.formattedDate}
            </time>
        </li>
      ))}
    </ol>
  );
}
