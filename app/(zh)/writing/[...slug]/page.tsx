import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { JsonLd } from "@/components/json-ld";
import { MdxComponents } from "@/components/mdx-components";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { getAllPosts, getPostBySlug, getPostPath } from "@/lib/posts";
import { absoluteUrl, siteConfig } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string[] }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const postPath = getPostPath(post.slug);
  const pageTitle = `${post.title} | ${siteConfig.name}`;

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: postPath,
      types: { "application/rss+xml": siteConfig.feedPath },
    },
    openGraph: {
      title: pageTitle,
      description: post.description,
      type: "article",
      url: postPath,
      siteName: siteConfig.name,
      locale: post.lang === "en" ? "en_US" : "zh_CN",
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      authors: [siteConfig.author],
      tags: [post.category, ...post.tags],
      images: [{ url: "/og.png", width: 1200, height: 630, alt: pageTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: post.description,
      images: ["/og.png"],
    },
  };
}

export default async function WritingPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const postPath = getPostPath(post.slug);
  const isEnglish = post.lang === "en";

  return (
    <article lang={isEnglish ? "en" : "zh-CN"} className="pb-12 pt-16 sm:pt-24">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          url: absoluteUrl(postPath),
          mainEntityOfPage: absoluteUrl(postPath),
          datePublished: post.date,
          dateModified: post.updated || post.date,
          inLanguage: isEnglish ? "en" : "zh-CN",
          author: { "@id": `${siteConfig.url}/#person` },
          keywords: [post.category, ...post.tags],
          image: absoluteUrl("/og.png"),
        }}
      />
      <header className="mb-16 max-w-3xl">
        <div className="mb-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper-soft dark:text-night-soft">
          <span>{post.category}</span>
          <time dateTime={post.date}>{post.formattedDate}</time>
          <span>{post.readingTime}</span>
          <span>{isEnglish ? "English" : "中文"}</span>
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}`}
              className="break-words underline-offset-4 transition-colors duration-300 ease-quiet hover:text-paper-ink hover:underline dark:hover:text-night-ink"
            >
              #{tag}
            </Link>
          ))}
        </div>
        <h1 className="text-balance text-4xl font-normal leading-[1.18] text-paper-ink sm:text-5xl dark:text-night-ink">
          {post.title}
        </h1>
        <p className="mt-8 max-w-measure text-lg leading-9 text-paper-soft dark:text-night-soft">
          {post.description}
        </p>
      </header>

      <div className="prose prose-paper max-w-measure dark:prose-invert">
        <MDXRemote
          source={post.content}
          components={MdxComponents}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [
                [
                  rehypePrettyCode,
                  {
                    theme: {
                      light: "github-light",
                      dark: "github-dark",
                    },
                  },
                ],
              ],
            },
          }}
        />
      </div>

      <aside className="mt-20 max-w-measure border-y border-paper-line py-8 dark:border-night-line">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-signal dark:text-signal-soft">Ziya · {siteConfig.role}</p>
        <p className="mt-4 leading-8 text-paper-soft dark:text-night-soft">
          {isEnglish
            ? "Writing about IT operations, internal systems, Network/SRE practice, and independent builds."
            : "记录 IT 运维、内部系统、Network/SRE 实践与独立开发。"}
        </p>
        <Link href={isEnglish ? "/en/about" : "/about"} className="mt-5 inline-block text-sm text-paper-ink underline underline-offset-4 dark:text-night-ink">
          {isEnglish ? "About me" : "关于我"}
        </Link>
      </aside>

      <div className="mt-14 max-w-3xl">
        <NewsletterSignup locale={post.lang} compact />
      </div>
    </article>
  );
}
