import { NewsletterPage } from "@/components/newsletter-page";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Ops & Build Notes",
  description: "每月一封关于 IT 运维、Network/SRE 实践与独立开发的现场笔记。",
  path: "/newsletter",
  translations: { "zh-CN": "/newsletter", en: "/en/newsletter", "x-default": "/newsletter" },
});

export default function NewsletterRoute() {
  return <NewsletterPage locale="zh" />;
}
