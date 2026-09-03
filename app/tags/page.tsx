import type { Metadata } from "next";
import Link from "next/link";
import { getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Tags",
  description: "Browse writing by tag.",
};

export default function TagsPage() {
  const tags = getAllTags();

  return (
    <div className="pb-12 pt-20 sm:pt-28">
      <header className="mb-20 max-w-2xl">
        <p className="mb-6 text-sm tracking-[0.18em] text-paper-soft dark:text-night-soft">TAGS</p>
        <h1 className="text-4xl font-normal leading-tight text-paper-ink sm:text-5xl dark:text-night-ink">
          给思绪留下一些索引。
        </h1>
      </header>
      <ul className="grid gap-x-10 border-t border-paper-line pt-8 sm:grid-cols-2 dark:border-night-line">
        {tags.map((tag) => (
          <li key={tag.name} className="border-b border-paper-line dark:border-night-line">
            <Link
              href={`/tags/${encodeURIComponent(tag.name)}`}
              className="flex items-baseline justify-between gap-6 py-5 text-paper-ink transition-colors duration-300 ease-quiet hover:text-moss dark:text-night-ink dark:hover:text-night-soft"
            >
              <span className="text-lg font-normal">#{tag.name}</span>
              <span className="text-sm text-paper-soft dark:text-night-soft">{tag.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
