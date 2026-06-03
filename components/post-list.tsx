import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

type PostListProps = {
  posts: PostMeta[];
};

export function PostList({ posts }: PostListProps) {
  return (
    <ol className="space-y-12 sm:space-y-14">
      {posts.map((post, index) => (
        <li key={post.slug}>
          <Link
            href={`/writing/${post.slug}`}
            className="group grid gap-5 border-t border-paper-line pt-8 sm:grid-cols-[5rem_1fr_9rem] dark:border-night-line"
          >
            <span className="text-sm leading-8 text-paper-soft dark:text-night-soft">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-balance text-2xl font-normal leading-snug text-paper-ink transition-colors duration-300 ease-quiet group-hover:text-moss sm:text-3xl dark:text-night-ink dark:group-hover:text-night-soft">
                {post.title}
              </h3>
              <p className="mt-4 max-w-measure text-base leading-8 text-paper-soft dark:text-night-soft">
                {post.description}
              </p>
              <p className="mt-5 text-sm text-paper-soft dark:text-night-soft">
                {post.category} · {post.readingTime}
              </p>
            </div>
            <time dateTime={post.date} className="text-sm leading-8 text-paper-soft dark:text-night-soft sm:text-right">
              {post.formattedDate}
            </time>
          </Link>
        </li>
      ))}
    </ol>
  );
}
