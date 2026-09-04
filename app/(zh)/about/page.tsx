import { AboutProfile } from "@/components/about-profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description: "关于 Ziya：酒店行业 IT Coordinator、内部系统建设者，以及 Network/SRE 学习者。",
  path: "/about",
  translations: { "zh-CN": "/about", en: "/en/about", "x-default": "/about" },
});

export default function AboutPage() {
  return <AboutProfile locale="zh" />;
}
