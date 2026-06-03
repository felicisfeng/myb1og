import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About the writer and this notebook.",
};

export default function AboutPage() {
  return (
    <div className="pb-12 pt-20 sm:pt-28">
      <article className="prose prose-paper max-w-measure dark:prose-invert">
        <p className="text-sm tracking-[0.18em] text-paper-soft dark:text-night-soft">ABOUT</p>
        <h1>你好，我在这里写下慢一点的东西。</h1>
        <p>
          这是一个个人博客模板，也是一册数字手札。它适合用来记录技术、阅读、生活切片，以及那些暂时还没有结论的想法。
        </p>
        <p>
          The site is intentionally quiet: generous spacing, soft contrast, simple navigation, and writing that comes first.
        </p>
      </article>
    </div>
  );
}
