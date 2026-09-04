import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/lib/work";

type PageMetadataOptions = {
  title?: string;
  description: string;
  path: string;
  locale?: Locale;
  translations?: Partial<Record<"zh-CN" | "en" | "x-default", string>>;
};

export function createPageMetadata({
  title,
  description,
  path,
  locale = "zh",
  translations,
}: PageMetadataOptions): Metadata {
  const resolvedTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;

  return {
    title: title || { absolute: siteConfig.title },
    description,
    alternates: {
      canonical: path,
      ...(translations ? { languages: translations } : {}),
      types: { "application/rss+xml": siteConfig.feedPath },
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: locale === "en" ? "en_US" : "zh_CN",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: siteConfig.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: ["/og.png"],
    },
  };
}
