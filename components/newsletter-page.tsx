import Link from "next/link";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/lib/work";

export function NewsletterPage({ locale }: { locale: Locale }) {
  const isEnglish = locale === "en";

  return (
    <div lang={isEnglish ? "en" : "zh-CN"} className="pb-12 pt-16 sm:pt-24">
      <header className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-signal dark:text-signal-soft">Newsletter</p>
        <h1 className="mt-7 text-balance text-4xl font-normal leading-tight text-paper-ink sm:text-6xl dark:text-night-ink">
          {siteConfig.newsletter.name}
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-9 text-paper-soft dark:text-night-soft">
          {isEnglish
            ? "A monthly field note about IT operations, Network/SRE practice, and independent products. No trend chasing—just the problem, the trade-offs, what failed, and what I learned."
            : "一份关于 IT 运维、Network/SRE 实践和独立产品的月度现场笔记。不追热点，只记录问题、取舍、失败与真正学到的东西。"}
        </p>
      </header>

      <div className="mt-14">
        <NewsletterSignup locale={locale} />
      </div>

      <section className="mt-16 grid gap-px border border-paper-line bg-paper-line dark:border-night-line dark:bg-night-line sm:grid-cols-3">
        {[
          isEnglish ? ["01", "Operate", "Lessons from real IT operations and internal systems."] : ["01", "Operate", "真实 IT 运维与内部系统中的方法。"],
          isEnglish ? ["02", "Learn", "Reproducible Network and SRE labs, runbooks, and retrospectives."] : ["02", "Learn", "可复现的网络与 SRE 实验、Runbook 和复盘。"],
          isEnglish ? ["03", "Build", "Progress and decisions behind small independent products."] : ["03", "Build", "独立产品背后的进展、判断与未完成部分。"],
        ].map(([number, title, description]) => (
          <article key={number} className="bg-paper p-7 dark:bg-night">
            <p className="text-xs text-paper-soft dark:text-night-soft">{number}</p>
            <h2 className="mt-7 text-xl text-paper-ink dark:text-night-ink">{title}</h2>
            <p className="mt-4 leading-7 text-paper-soft dark:text-night-soft">{description}</p>
          </article>
        ))}
      </section>

      <p className="mt-12 text-sm leading-7 text-paper-soft dark:text-night-soft">
        {isEnglish ? "Prefer a feed reader?" : "更喜欢阅读器？"}{" "}
        <Link href={siteConfig.feedPath} className="text-paper-ink underline underline-offset-4 dark:text-night-ink">
          {isEnglish ? "Follow every post via RSS." : "通过 RSS 获取每篇更新。"}
        </Link>
        {siteConfig.newsletter.archiveUrl && (
          <>
            {" "}
            <Link
              href={siteConfig.newsletter.archiveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-paper-ink underline underline-offset-4 dark:text-night-ink"
            >
              {isEnglish ? "Browse past issues." : "浏览往期邮件。"}
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
