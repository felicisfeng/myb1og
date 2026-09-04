import Link from "next/link";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/lib/work";

type NewsletterSignupProps = {
  locale?: Locale;
  compact?: boolean;
};

export function NewsletterSignup({ locale = "zh", compact = false }: NewsletterSignupProps) {
  const isEnglish = locale === "en";
  const actionUrl = siteConfig.newsletter.actionUrl;

  return (
    <section
      className={`border border-paper-line bg-paper-muted/55 dark:border-night-line dark:bg-night-muted/70 ${
        compact ? "p-6 sm:p-8" : "p-7 sm:p-10"
      }`}
      aria-labelledby={`newsletter-heading-${locale}`}
    >
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-signal dark:text-signal-soft">
        {siteConfig.newsletter.name}
      </p>
      <h2
        id={`newsletter-heading-${locale}`}
        className="mt-5 max-w-2xl text-balance text-2xl font-normal leading-snug text-paper-ink sm:text-3xl dark:text-night-ink"
      >
        {isEnglish
          ? "One monthly note on operating, building, and learning."
          : "每月一次，分享我如何解决、构建与学习。"}
      </h2>
      {!compact && (
        <p className="mt-5 max-w-2xl text-base leading-8 text-paper-soft dark:text-night-soft">
          {isEnglish
            ? "Lessons from real IT operations, hands-on Network/SRE experiments, and independent products—focused on the problem, the trade-offs, and what I learned."
            : "记录真实 IT 运维中学到的方法、Network/SRE 实验，以及独立产品的构建过程；关注问题、取舍与复盘，不追逐工具清单。"}
        </p>
      )}

      {actionUrl ? (
        <form
          action={actionUrl}
          method="post"
          className="mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <label className="sr-only" htmlFor={`newsletter-email-${locale}`}>
            {isEnglish ? "Email address" : "邮箱地址"}
          </label>
          <input
            id={`newsletter-email-${locale}`}
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder={isEnglish ? "you@example.com" : "你的邮箱"}
            className="min-h-12 flex-1 border border-paper-line bg-paper px-4 text-base text-paper-ink outline-none transition-colors placeholder:text-paper-soft/70 focus:border-signal dark:border-night-line dark:bg-night dark:text-night-ink dark:placeholder:text-night-soft/70 dark:focus:border-signal-soft"
          />
          <input type="hidden" name="embed" value="1" />
          <button
            type="submit"
            className="min-h-12 bg-paper-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-signal dark:bg-night-ink dark:text-night dark:hover:bg-signal-soft"
          >
            {isEnglish ? "Subscribe" : "订阅月报"}
          </button>
        </form>
      ) : (
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Link
            href={siteConfig.feedPath}
            className="inline-flex min-h-12 items-center border border-paper-ink px-5 text-sm font-medium text-paper-ink transition-colors hover:bg-paper-ink hover:text-paper dark:border-night-ink dark:text-night-ink dark:hover:bg-night-ink dark:hover:text-night"
          >
            {isEnglish ? "Follow via RSS" : "先通过 RSS 订阅"}
          </Link>
          <p className="text-sm text-paper-soft dark:text-night-soft">
            {isEnglish ? "Email subscriptions are opening soon." : "邮件订阅入口正在开放中。"}
          </p>
        </div>
      )}

      <p className="mt-4 text-sm leading-6 text-paper-soft dark:text-night-soft">
        {isEnglish
          ? "About one email a month. Unsubscribe anytime. Subscriptions are managed by Buttondown and are not stored on this site."
          : "每月约一封，可随时退订。邮箱由 Buttondown 管理，本站不保存订阅信息。"}
      </p>
    </section>
  );
}
