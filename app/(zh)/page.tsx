import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { PostList } from "@/components/post-list";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import { localize, workItems } from "@/lib/work";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.descriptionZh,
  alternates: {
    canonical: "/",
    languages: { "zh-CN": "/", en: "/en", "x-default": "/" },
    types: { "application/rss+xml": siteConfig.feedPath },
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.descriptionZh,
    url: "/",
    siteName: siteConfig.name,
    locale: "zh_CN",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: siteConfig.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.descriptionZh,
    images: ["/og.png"],
  },
};

export default function HomePage() {
  const posts = getAllPosts().slice(0, 6);
  const featuredWork = workItems.filter((item) => item.featured);
  const sameAs = [siteConfig.links.github, siteConfig.links.linkedin].filter(
    (value): value is string => Boolean(value),
  );

  return (
    <div className="pb-12 pt-14 sm:pt-20">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${siteConfig.url}/#website`,
            name: siteConfig.name,
            url: siteConfig.url,
            description: siteConfig.descriptionZh,
            inLanguage: ["zh-CN", "en"],
          },
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": `${siteConfig.url}/#person`,
            name: siteConfig.author,
            url: siteConfig.url,
            jobTitle: siteConfig.role,
            sameAs,
          },
        ]}
      />

      <section className="relative overflow-hidden border-y border-paper-line py-14 dark:border-night-line sm:py-20">
        <div className="ops-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] border-l border-paper-line opacity-70 dark:border-night-line sm:block" />
        <div className="relative max-w-3xl pr-0 sm:pr-12">
          <p className="mb-8 text-sm font-medium tracking-[0.16em] text-signal dark:text-signal-soft">
            IT OPERATIONS · INTERNAL SYSTEMS · NETWORK &amp; SRE
          </p>
          <h1 className="max-w-3xl text-balance text-4xl font-normal leading-[1.12] text-paper-ink sm:text-6xl dark:text-night-ink">
            把真实的运维问题，做成可持续工作的系统。
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-9 text-paper-soft dark:text-night-soft">
            我是 Ziya，目前在酒店行业从事 IT 协调与运营工作。我主导过运维工单与固定资产盘点系统的建设；公开内容只保留经泛化的职责与方法。我也在通过实验、写作和独立产品，持续向 Network Engineering 与 SRE 深入。
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex min-h-12 items-center bg-paper-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-signal dark:bg-night-ink dark:text-night dark:hover:bg-signal-soft"
            >
              查看工作
            </Link>
            <Link
              href="/archives"
              className="inline-flex min-h-12 items-center border border-paper-line px-5 text-sm font-medium text-paper-ink transition-colors hover:border-paper-ink dark:border-night-line dark:text-night-ink dark:hover:border-night-ink"
            >
              阅读文章
            </Link>
            {siteConfig.links.resume && (
              <Link
                href={siteConfig.links.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center border border-paper-line px-5 text-sm font-medium text-paper-ink transition-colors hover:border-paper-ink dark:border-night-line dark:text-night-ink dark:hover:border-night-ink"
              >
                下载简历
              </Link>
            )}
          </div>
        </div>
      </section>

      <dl className="grid border-b border-paper-line py-7 dark:border-night-line sm:grid-cols-3">
        {[
          ["当前", `酒店行业 · ${siteConfig.role}`],
          ["经验", "IT 运维 · 内部系统 · 流程改进"],
          ["方向", siteConfig.direction],
        ].map(([term, detail]) => (
          <div key={term} className="py-3 sm:py-0">
            <dt className="text-xs uppercase tracking-[0.16em] text-paper-soft dark:text-night-soft">{term}</dt>
            <dd className="mt-2 text-sm text-paper-ink dark:text-night-ink">{detail}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-24 sm:mt-32" aria-labelledby="selected-work">
        <div className="mb-10 flex flex-col gap-5 border-b border-paper-line pb-6 dark:border-night-line sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-signal dark:text-signal-soft">Selected work</p>
            <h2 id="selected-work" className="mt-4 text-3xl font-normal text-paper-ink sm:text-4xl dark:text-night-ink">
              工作、系统与正在形成的能力。
            </h2>
          </div>
          <Link href="/projects" className="text-sm text-paper-soft underline-offset-4 hover:text-paper-ink hover:underline dark:text-night-soft dark:hover:text-night-ink">
            查看全部案例
          </Link>
        </div>
        <div className="grid gap-px border border-paper-line bg-paper-line dark:border-night-line dark:bg-night-line lg:grid-cols-3">
          {featuredWork.map((item, index) => (
            <article key={item.id} className="bg-paper p-7 dark:bg-night sm:p-8">
              <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.14em] text-paper-soft dark:text-night-soft">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{localize(item.status, "zh")}</span>
              </div>
              <h3 className="mt-10 text-2xl font-normal leading-snug text-paper-ink dark:text-night-ink">
                {localize(item.title, "zh")}
              </h3>
              <p className="mt-4 text-base leading-8 text-paper-soft dark:text-night-soft">
                {localize(item.description, "zh")}
              </p>
              <p className="mt-7 text-sm font-medium text-paper-ink dark:text-night-ink">
                {localize(item.role, "zh")}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-24 sm:mt-32" aria-labelledby="recent-writing">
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

      <div className="mt-24 sm:mt-32">
        <NewsletterSignup />
      </div>

    </div>
  );
}
