import Link from "next/link";
import { PostList } from "@/components/post-list";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const posts = getAllPosts().slice(0, 6);

  return (
    <div className="pb-12 pt-20 sm:pt-28">
      <section className="max-w-3xl">
        <p className="mb-8 text-sm tracking-[0.18em] text-paper-soft dark:text-night-soft">
          PERSONAL JOURNAL / 个人手札
        </p>
        <h1 className="max-w-2xl text-balance text-4xl font-normal leading-[1.18] text-paper-ink sm:text-5xl dark:text-night-ink">
          {siteConfig.intro}
        </h1>
        <blockquote className="mt-12 max-w-measure border-l border-paper-line pl-5 text-lg leading-9 text-paper-soft dark:border-night-line dark:text-night-soft">
          “把日常写慢一点，让思想有地方回声。”
          <span className="mt-3 block text-sm">Write slowly enough for ordinary days to echo.</span>
        </blockquote>
      </section>

      <section className="mt-28 sm:mt-36" aria-labelledby="recent-writing">
        <div className="mb-12 flex items-baseline justify-between gap-8 border-b border-paper-line pb-5 dark:border-night-line">
          <h2 id="recent-writing" className="text-sm font-medium uppercase tracking-[0.18em] text-paper-ink dark:text-night-ink">
            Recent Writing
          </h2>
          <Link
            href="/archives"
            className="text-sm text-paper-soft underline-offset-4 transition-colors duration-300 ease-quiet hover:text-paper-ink hover:underline dark:text-night-soft dark:hover:text-night-ink"
          >
            All notes
          </Link>
        </div>
        <PostList posts={posts} />
      </section>
    </div>
  );
}
