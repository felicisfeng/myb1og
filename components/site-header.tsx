"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
  const navItems = isEnglish
    ? [
        { href: "/en/projects", label: "Work" },
        { href: "/archives", label: "Writing" },
        { href: "/en/about", label: "About" },
      ]
    : [
        { href: "/projects", label: "案例" },
        { href: "/archives", label: "写作" },
        { href: "/about", label: "关于" },
      ];
  const homeHref = isEnglish ? "/en" : "/";
  const languagePairs: Record<string, string> = {
    "/": "/en",
    "/about": "/en/about",
    "/projects": "/en/projects",
    "/newsletter": "/en/newsletter",
    "/privacy": "/en/privacy",
  };
  const languageHref = isEnglish
    ? Object.entries(languagePairs).find(([, englishPath]) => englishPath === pathname)?.[0] || "/"
    : languagePairs[pathname] || "/en";

  return (
    <header className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
      <Link
        href={homeHref}
        className="w-fit text-base font-semibold tracking-wide text-paper-ink transition-colors duration-300 ease-quiet hover:text-signal dark:text-night-ink dark:hover:text-signal-soft"
      >
        {siteConfig.name}
      </Link>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-paper-soft dark:text-night-soft"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="underline-offset-4 transition-colors duration-300 ease-quiet hover:text-paper-ink hover:underline aria-[current=page]:text-paper-ink dark:hover:text-night-ink dark:aria-[current=page]:text-night-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href={isEnglish ? "/en/newsletter" : "/newsletter"}
          aria-current={pathname.endsWith("/newsletter") ? "page" : undefined}
          className="inline-flex min-h-11 items-center border border-paper-line px-3 text-sm font-medium text-paper-ink transition-colors hover:border-signal hover:text-signal aria-[current=page]:border-signal dark:border-night-line dark:text-night-ink dark:hover:border-signal-soft dark:hover:text-signal-soft"
        >
          {isEnglish ? "Subscribe" : "订阅"}
        </Link>
        <Link
          href={languageHref}
          hrefLang={isEnglish ? "zh-CN" : "en"}
          className="inline-flex min-h-11 items-center text-xs font-medium uppercase tracking-[0.14em] text-paper-soft transition-colors hover:text-paper-ink dark:text-night-soft dark:hover:text-night-ink"
          aria-label={isEnglish ? "切换到中文" : "Switch to English"}
        >
          {isEnglish ? "中文" : "EN"}
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
