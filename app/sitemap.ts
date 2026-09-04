import type { MetadataRoute } from "next";
import { getAllPosts, getAllTags, getPostPath } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedRoutes = [
    ["/", "/en"],
    ["/about", "/en/about"],
    ["/projects", "/en/projects"],
    ["/newsletter", "/en/newsletter"],
    ["/privacy", "/en/privacy"],
  ] as const;

  const localizedEntries = localizedRoutes.flatMap(([zhPath, enPath]) => {
    const languages = {
      "zh-CN": absoluteUrl(zhPath),
      en: absoluteUrl(enPath),
      "x-default": absoluteUrl(zhPath),
    };

    return [
      {
        url: absoluteUrl(zhPath),
        changeFrequency: "monthly" as const,
        alternates: { languages },
      },
      {
        url: absoluteUrl(enPath),
        changeFrequency: "monthly" as const,
        alternates: { languages },
      },
    ];
  });

  const utilityEntries = ["/archives", "/tags", "/friends"].map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: "weekly" as const,
  }));

  const posts = getAllPosts().map((post) => ({
    url: absoluteUrl(getPostPath(post.slug)),
    lastModified: new Date(post.updated || post.date),
    changeFrequency: "monthly" as const,
  }));

  const tags = getAllTags().map((tag) => ({
    url: absoluteUrl(`/tags/${encodeURIComponent(tag.name)}`),
    changeFrequency: "weekly" as const,
  }));

  return [...localizedEntries, ...utilityEntries, ...posts, ...tags];
}
