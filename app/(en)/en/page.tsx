import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { PostList } from "@/components/post-list";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import { localize, workItems } from "@/lib/work";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
  alternates: {
    canonical: "/en",
    languages: { "zh-CN": "/", en: "/en", "x-default": "/" },
    types: { "application/rss+xml": siteConfig.feedPath },
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/en",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: siteConfig.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/og.png"],
  },
};

export default function EnglishHomePage() {
  const posts = getAllPosts().filter((post) => post.lang === "en").slice(0, 6);
  const featuredWork = workItems.filter((item) => item.featured);

  return (
    <div lang="en" className="pb-12 pt-14 sm:pt-20">
      <section className="relative overflow-hidden border-y border-paper-line py-14 dark:border-night-line sm:py-20">
        <div className="ops-grid pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] border-l border-paper-line opacity-70 dark:border-night-line sm:block" />
        <div className="relative max-w-3xl pr-0 sm:pr-12">
          <p className="mb-8 text-sm font-medium tracking-[0.16em] text-signal dark:text-signal-soft">
            IT OPERATIONS · INTERNAL SYSTEMS · NETWORK &amp; SRE
          </p>
          <h1 className="max-w-3xl text-balance text-4xl font-normal leading-[1.12] text-paper-ink sm:text-6xl dark:text-night-ink">
            I turn real IT operations problems into practical, maintainable systems.
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-9 text-paper-soft dark:text-night-soft">
            I’m Ziya, an IT Coordinator in the hospitality industry. I led the delivery of internal service-request and fixed-asset inventory systems; the public descriptions retain only generalized responsibilities and methods. I’m also deepening my work in Network Engineering and SRE through hands-on labs, writing, and independent products.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/en/projects" className="inline-flex min-h-12 items-center bg-paper-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-signal dark:bg-night-ink dark:text-night dark:hover:bg-signal-soft">
              View my work
            </Link>
            <Link href="/archives" className="inline-flex min-h-12 items-center border border-paper-line px-5 text-sm font-medium text-paper-ink transition-colors hover:border-paper-ink dark:border-night-line dark:text-night-ink dark:hover:border-night-ink">
              Read my writing
            </Link>
            {siteConfig.links.resume && (
              <Link href={siteConfig.links.resume} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center border border-paper-line px-5 text-sm font-medium text-paper-ink transition-colors hover:border-paper-ink dark:border-night-line dark:text-night-ink dark:hover:border-night-ink">
                Download résumé
              </Link>
            )}
          </div>
        </div>
      </section>

      <dl className="grid border-b border-paper-line py-7 dark:border-night-line sm:grid-cols-3">
        {[
          ["Now", `Hospitality industry · ${siteConfig.role}`],
          ["Experience", "IT Operations · Internal Systems · Workflow Improvement"],
          ["Growing into", siteConfig.direction],
        ].map(([term, detail]) => (
          <div key={term} className="py-3 sm:py-0">
            <dt className="text-xs uppercase tracking-[0.16em] text-paper-soft dark:text-night-soft">{term}</dt>
            <dd className="mt-2 text-sm text-paper-ink dark:text-night-ink">{detail}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-24 sm:mt-32" aria-labelledby="selected-work-en">
        <div className="mb-10 flex flex-col gap-5 border-b border-paper-line pb-6 dark:border-night-line sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-signal dark:text-signal-soft">Selected work</p>
            <h2 id="selected-work-en" className="mt-4 text-3xl font-normal text-paper-ink sm:text-4xl dark:text-night-ink">
              Systems delivered and skills in progress.
            </h2>
          </div>
          <Link href="/en/projects" className="text-sm text-paper-soft underline-offset-4 hover:text-paper-ink hover:underline dark:text-night-soft dark:hover:text-night-ink">View all work</Link>
        </div>
        <div className="grid gap-px border border-paper-line bg-paper-line dark:border-night-line dark:bg-night-line lg:grid-cols-3">
          {featuredWork.map((item, index) => (
            <article key={item.id} className="bg-paper p-7 dark:bg-night sm:p-8">
              <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.14em] text-paper-soft dark:text-night-soft">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{localize(item.status, "en")}</span>
              </div>
              <h3 className="mt-10 text-2xl font-normal leading-snug text-paper-ink dark:text-night-ink">{localize(item.title, "en")}</h3>
              <p className="mt-4 text-base leading-8 text-paper-soft dark:text-night-soft">{localize(item.description, "en")}</p>
              <p className="mt-7 text-sm font-medium text-paper-ink dark:text-night-ink">{localize(item.role, "en")}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-24 sm:mt-32" aria-labelledby="recent-writing-en">
        <div className="mb-12 flex items-baseline justify-between gap-8 border-b border-paper-line pb-5 dark:border-night-line">
          <h2 id="recent-writing-en" className="text-sm font-medium uppercase tracking-[0.18em] text-paper-ink dark:text-night-ink">Writing in English</h2>
          <Link href="/archives" className="text-sm text-paper-soft underline-offset-4 hover:text-paper-ink hover:underline dark:text-night-soft dark:hover:text-night-ink">All notes</Link>
        </div>
        {posts.length ? (
          <PostList posts={posts} />
        ) : (
          <p className="text-paper-soft dark:text-night-soft">English notes are in progress. The full archive includes bilingual writing.</p>
        )}
      </section>

      <div className="mt-24 sm:mt-32">
        <NewsletterSignup locale="en" />
      </div>
    </div>
  );
}
