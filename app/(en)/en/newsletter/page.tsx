import { NewsletterPage } from "@/components/newsletter-page";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Ops & Build Notes",
  description: "A monthly field note about IT operations, Network/SRE practice, and independent products.",
  path: "/en/newsletter",
  locale: "en",
  translations: { "zh-CN": "/newsletter", en: "/en/newsletter", "x-default": "/newsletter" },
});

export default function EnglishNewsletterRoute() {
  return <NewsletterPage locale="en" />;
}
