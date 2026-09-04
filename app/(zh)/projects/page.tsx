import { WorkOverview } from "@/components/work-overview";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Work",
  description: "Ziya 的企业 IT 系统、Network/SRE 实践与独立开发作品。",
  path: "/projects",
  translations: { "zh-CN": "/projects", en: "/en/projects", "x-default": "/projects" },
});

export default function ProjectsPage() {
  return <WorkOverview locale="zh" />;
}
