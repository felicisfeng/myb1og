import { WorkOverview } from "@/components/work-overview";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Work",
  description: "Enterprise IT systems, Network and SRE practice, and independent products by Ziya.",
  path: "/en/projects",
  locale: "en",
  translations: { "zh-CN": "/projects", en: "/en/projects", "x-default": "/projects" },
});

export default function EnglishProjectsPage() {
  return <WorkOverview locale="en" />;
}
