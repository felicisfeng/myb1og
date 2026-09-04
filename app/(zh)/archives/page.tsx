import Link from "next/link";
import { PostList } from "@/components/post-list";
import { createPageMetadata } from "@/lib/metadata";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Archives",
  description: "All essays, notes, and field records.",
  path: "/archives",
});

export default function ArchivesPage() {
  const posts = getAllPosts();

  return (
    <div className="pb-12 pt-20 sm:pt-28">
      <header className="mb-20 max-w-3xl">
        <p className="mb-6 text-sm font-medium tracking-[0.18em] text-signal dark:text-signal-soft">WRITING / 写作</p>
        <h1 className="text-4xl font-normal leading-tight text-paper-ink sm:text-5xl dark:text-night-ink">
          从运维现场、可靠性实验到独立开发。
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-paper-soft dark:text-night-soft">
          文章保留写作时自然使用的语言，并标注中文或 English。每篇更新都可以通过 RSS 获取。
        </p>
        <div className="mt-7 flex flex-wrap gap-4 text-sm">
          <Link href={siteConfig.feedPath} className="text-paper-ink underline underline-offset-4 dark:text-night-ink">RSS</Link>
          <Link href="/newsletter" className="text-paper-ink underline underline-offset-4 dark:text-night-ink">Newsletter</Link>
          <Link href="/tags" className="text-paper-ink underline underline-offset-4 dark:text-night-ink">Tags</Link>
        </div>
      </header>
      <PostList posts={posts} />
    </div>
  );
}
