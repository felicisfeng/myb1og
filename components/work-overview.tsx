import Link from "next/link";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { siteConfig } from "@/lib/site";
import {
  getWorkByGroup,
  localize,
  workGroupCopy,
  type Locale,
  type WorkGroup,
} from "@/lib/work";

const groupOrder: WorkGroup[] = ["enterprise", "reliability", "build"];

export function WorkOverview({ locale }: { locale: Locale }) {
  const isEnglish = locale === "en";

  return (
    <div lang={isEnglish ? "en" : "zh-CN"} className="pb-12 pt-16 sm:pt-24">
      <header className="max-w-3xl border-b border-paper-line pb-14 dark:border-night-line">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-signal dark:text-signal-soft">
          Work / {isEnglish ? "Selected systems and builds" : "系统、实践与作品"}
        </p>
        <h1 className="mt-7 text-balance text-4xl font-normal leading-tight text-paper-ink sm:text-6xl dark:text-night-ink">
          {isEnglish
            ? "Work shaped by operational reality."
            : "从运维现场出发，把问题变成能持续工作的方案。"}
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-9 text-paper-soft dark:text-night-soft">
          {isEnglish
            ? "This is more than a deliverables list. Each entry states my role, the problem space, and the stage of the work. Internal projects are anonymized where needed."
            : "这里不只陈列结果，也说明问题从哪里来、我承担了什么，以及项目目前走到了哪一步。企业内部项目会做必要的脱敏。"}
        </p>
      </header>

      <div className="mt-20 space-y-24">
        {groupOrder.map((group) => {
          const copy = workGroupCopy[group];
          const items = getWorkByGroup(group);

          return (
            <section key={group} aria-labelledby={`work-${group}-${locale}`}>
              <div className="mb-9 grid gap-5 border-b border-paper-line pb-6 dark:border-night-line sm:grid-cols-[1fr_1.4fr] sm:items-end">
                <h2
                  id={`work-${group}-${locale}`}
                  className="text-2xl font-normal text-paper-ink sm:text-3xl dark:text-night-ink"
                >
                  {localize(copy.label, locale)}
                </h2>
                <p className="max-w-xl leading-7 text-paper-soft dark:text-night-soft">
                  {localize(copy.description, locale)}
                </p>
              </div>

              <div className="grid gap-px border border-paper-line bg-paper-line dark:border-night-line dark:bg-night-line sm:grid-cols-2">
                {items.map((item) => (
                  <article key={item.id} id={item.id} className="flex flex-col bg-paper p-7 dark:bg-night sm:p-9">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.14em] text-paper-soft dark:text-night-soft">
                      <span>{localize(item.status, locale)}</span>
                      <span>{localize(item.role, locale)}</span>
                    </div>
                    <h3 className="mt-9 text-2xl font-normal leading-snug text-paper-ink dark:text-night-ink">
                      {localize(item.title, locale)}
                    </h3>
                    <p className="mt-5 flex-1 text-base leading-8 text-paper-soft dark:text-night-soft">
                      {localize(item.description, locale)}
                    </p>
                    <ul className="mt-7 flex flex-wrap gap-2" aria-label={isEnglish ? "Technologies and topics" : "技术与主题"}>
                      {item.tags.map((tag) => (
                        <li key={tag} className="border border-paper-line px-2.5 py-1 text-xs text-paper-soft dark:border-night-line dark:text-night-soft">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    {item.confidential && (
                      <p className="mt-6 border-l-2 border-signal/60 pl-3 text-sm leading-6 text-paper-soft dark:border-signal-soft/60 dark:text-night-soft">
                        {isEnglish
                          ? "The public version contains only anonymized workflows, responsibilities, and design decisions."
                          : "公开版本仅展示脱敏后的流程、个人职责与设计思路。"}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <section className="mt-24 border-y border-paper-line py-10 dark:border-night-line sm:flex sm:items-center sm:justify-between sm:gap-10">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-normal text-paper-ink dark:text-night-ink">
            {isEnglish ? "The evidence will keep growing." : "让证据继续生长。"}
          </h2>
          <p className="mt-4 leading-8 text-paper-soft dark:text-night-soft">
            {isEnglish
              ? "The next additions are sanitized diagrams, runbooks, verified outcomes, and links to public builds—not inflated claims."
              : "下一步会逐步补充脱敏架构图、Runbook、可核实结果和公开作品链接，而不是用无法证明的形容词填满页面。"}
          </p>
        </div>
        <Link
          href={siteConfig.links.github}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex min-h-12 shrink-0 items-center border border-paper-ink px-5 text-sm font-medium text-paper-ink transition-colors hover:bg-paper-ink hover:text-paper dark:border-night-ink dark:text-night-ink dark:hover:bg-night-ink dark:hover:text-night sm:mt-0"
        >
          {isEnglish ? "View GitHub" : "查看 GitHub"}
        </Link>
      </section>

      <div className="mt-24">
        <NewsletterSignup locale={locale} compact />
      </div>
    </div>
  );
}
