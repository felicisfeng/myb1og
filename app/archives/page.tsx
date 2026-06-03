import type { Metadata } from "next";
import { PostList } from "@/components/post-list";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Archives",
  description: "All essays, notes, and field records.",
};

export default function ArchivesPage() {
  const posts = getAllPosts();

  return (
    <div className="pb-12 pt-20 sm:pt-28">
      <header className="mb-20 max-w-2xl">
        <p className="mb-6 text-sm tracking-[0.18em] text-paper-soft dark:text-night-soft">ARCHIVES</p>
        <h1 className="text-4xl font-normal leading-tight text-paper-ink sm:text-5xl dark:text-night-ink">
          所有写下来的片刻。
        </h1>
      </header>
      <PostList posts={posts} />
    </div>
  );
}
