import Link from "next/link";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/lib/work";

export function SiteFooter({ locale = "zh" }: { locale?: Locale }) {
  const isEnglish = locale === "en";
  const links = [
    { label: "RSS", href: siteConfig.feedPath },
    { label: "Newsletter", href: isEnglish ? "/en/newsletter" : "/newsletter" },
    { label: "Privacy", href: isEnglish ? "/en/privacy" : "/privacy" },
    { label: "GitHub", href: siteConfig.links.github },
    ...(siteConfig.links.linkedin
      ? [{ label: "LinkedIn", href: siteConfig.links.linkedin }]
      : []),
    ...(siteConfig.links.email
      ? [{ label: "Email", href: `mailto:${siteConfig.links.email}` }]
      : []),
  ];

  return (
    <footer className="mt-28 border-t border-paper-line py-9 text-sm text-paper-soft dark:border-night-line dark:text-night-soft">
      <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-medium text-paper-ink dark:text-night-ink">{siteConfig.name}</p>
          <p className="mt-2 max-w-lg leading-7">
            {isEnglish
              ? "Follow every post via RSS, or get the monthly digest by email."
              : "每篇更新可通过 RSS 获取；每月总结可订阅 Newsletter。"}
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
          {links.map((link) => {
            const external = link.href.startsWith("http");

            return (
              <Link
                key={link.label}
                href={link.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="underline-offset-4 transition-colors hover:text-paper-ink hover:underline dark:hover:text-night-ink"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mt-8 flex flex-col gap-2 text-xs sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {siteConfig.author}</p>
        <p>{isEnglish ? "Views are my own." : "个人观点，不代表雇主立场。"}</p>
      </div>
    </footer>
  );
}
