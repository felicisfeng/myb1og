import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostList } from "@/components/post-list";
import { createPageMetadata } from "@/lib/metadata";
import { decodeRouteSegment, getAllTags, getPostsByTag } from "@/lib/posts";

type Props = {
  params: Promise<{ tag: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag: tag.name }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const decodedTag = decodeRouteSegment(tag);

  if (!decodedTag) {
    return {};
  }

  const path = `/tags/${encodeURIComponent(decodedTag)}`;

  return createPageMetadata({
    title: `#${decodedTag}`,
    description: `Writing tagged ${decodedTag}.`,
    path,
  });
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const decodedTag = decodeRouteSegment(tag);

  if (!decodedTag) {
    notFound();
  }

  const posts = getPostsByTag(decodedTag);

  if (!posts.length) {
    notFound();
  }

  return (
    <div className="pb-12 pt-20 sm:pt-28">
      <Link
        href="/tags"
        className="text-sm text-paper-soft underline-offset-4 transition-colors duration-300 ease-quiet hover:text-paper-ink hover:underline dark:text-night-soft dark:hover:text-night-ink"
      >
        All tags
      </Link>
      <header className="mb-20 mt-10 max-w-2xl">
        <p className="mb-6 text-sm tracking-[0.18em] text-paper-soft dark:text-night-soft">TAG</p>
        <h1 className="break-words text-4xl font-normal leading-tight text-paper-ink sm:text-5xl dark:text-night-ink">
          #{decodedTag}
        </h1>
      </header>
      <PostList posts={posts} />
    </div>
  );
}
