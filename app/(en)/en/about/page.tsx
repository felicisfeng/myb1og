import { AboutProfile } from "@/components/about-profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description: "About Ziya, an IT Coordinator building internal systems and growing into Network Engineering and SRE.",
  path: "/en/about",
  locale: "en",
  translations: { "zh-CN": "/about", en: "/en/about", "x-default": "/about" },
});

export default function EnglishAboutPage() {
  return <AboutProfile locale="en" />;
}
