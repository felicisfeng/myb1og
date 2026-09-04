import type { MetadataRoute } from "next";
import { getAllPosts, getPostPath } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/archives", "/projects", "/friends", "/about"].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
  }));

  const posts = getAllPosts().map((post) => ({
    url: `${siteConfig.url}${getPostPath(post.slug)}`,
    lastModified: new Date(post.date),
  }));

  return [...routes, ...posts];
}
