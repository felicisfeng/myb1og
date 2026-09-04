import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { MdxComponents } from "@/components/mdx-components";
import { getAllPosts, getPostBySlug, getPostPath } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string[] }>;
};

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

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: postPath,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `${siteConfig.url}${postPath}`,
      publishedTime: post.date,
      authors: [siteConfig.author],
    },
  };
}

export default async function WritingPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="pb-12 pt-16 sm:pt-24">
      <header className="mb-16 max-w-3xl">
        <div className="mb-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper-soft dark:text-night-soft">
          <span>{post.category}</span>
          <time dateTime={post.date}>{post.formattedDate}</time>
          <span>{post.readingTime}</span>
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
    </article>
  );
}
