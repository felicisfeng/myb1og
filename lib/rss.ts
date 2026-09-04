import type { PostMeta } from "@/lib/posts";
import { getPostPath } from "@/lib/posts";
import { absoluteUrl, siteConfig } from "@/lib/site";

function sanitizeXml(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

function escapeXml(value: string) {
  return sanitizeXml(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildRss(posts: PostMeta[]) {
  const items = posts
    .map((post) => {
      const url = absoluteUrl(getPostPath(post.slug));
      const categories = [post.category, ...post.tags]
        .map((category) => `      <category>${escapeXml(category)}</category>`)
        .join("\n");

      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
        `      <description>${escapeXml(post.description)}</description>`,
        `      <dc:language>${post.lang === "en" ? "en" : "zh-CN"}</dc:language>`,
        categories,
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");
  const latestTimestamp = posts.reduce(
    (latest, post) => Math.max(latest, Date.parse(post.updated || post.date)),
    0,
  );
  const latestDate = latestTimestamp ? new Date(latestTimestamp).toUTCString() : null;

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "  <channel>",
    `    <title>${escapeXml(siteConfig.title)}</title>`,
    `    <link>${escapeXml(siteConfig.url)}</link>`,
    `    <description>${escapeXml(siteConfig.description)}</description>`,
    "    <language>zh-CN</language>",
    `    <atom:link href="${escapeXml(absoluteUrl(siteConfig.feedPath))}" rel="self" type="application/rss+xml" />`,
    ...(latestDate ? [`    <lastBuildDate>${latestDate}</lastBuildDate>`] : []),
    items,
    "  </channel>",
    "</rss>",
  ]
    .filter(Boolean)
    .join("\n");
}
