import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/lib/work";

export function AboutProfile({ locale }: { locale: Locale }) {
  const isEnglish = locale === "en";
  const path = isEnglish ? "/en/about" : "/about";
  const sameAs = [siteConfig.links.github, siteConfig.links.linkedin].filter(
    (value): value is string => Boolean(value),
  );

  return (
    <div lang={isEnglish ? "en" : "zh-CN"} className="pb-12 pt-16 sm:pt-24">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: `${siteConfig.url}${path}`,
          mainEntity: {
            "@type": "Person",
            "@id": `${siteConfig.url}/#person`,
            name: siteConfig.author,
            url: siteConfig.url,
            jobTitle: siteConfig.role,
            sameAs,
          },
        }}
      />
      <article className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-signal dark:text-signal-soft">About</p>
        <h1 className="mt-7 text-balance text-4xl font-normal leading-tight text-paper-ink sm:text-6xl dark:text-night-ink">
          {isEnglish ? "Hi, I’m Ziya." : "你好，我是 Ziya。"}
        </h1>
        <div className="mt-12 space-y-7 text-lg leading-9 text-paper-soft dark:text-night-soft">
          {isEnglish ? (
            <>
              <p>I currently work as an IT Coordinator in the hospitality industry. I’m less interested in being defined by a particular tool than in a practical question: can I understand a messy operational problem, make it clear, build a workable solution, and remain responsible for it after launch?</p>
              <p>I led the delivery and ongoing operation of internal service-request and fixed-asset inventory systems using a low-code platform. Public descriptions retain only generalized responsibilities, workflows, and methods. Those projects clarified the part of technology work I care about most: the point where systems, workflows, and people meet.</p>
              <p>My next direction is Network Engineering and SRE. I’m strengthening the fundamentals through cloud-server labs, reproducible configuration, monitoring and alerting, runbooks, and incident practice. I don’t present that transition as finished; this site documents the work as it happens.</p>
              <p>Outside my day job, I build small independent products, including a New Concept English learning guide, a Git companion, a lightweight Android expense tracker, and a chat-history analysis tool.</p>
              <p>This site is both a portfolio and a working notebook: a place to see what I have built, how I think, and where I am heading.</p>
            </>
          ) : (
            <>
              <p>我目前在酒店行业从事 IT 协调与运营工作。相比把自己定义成某一种工具的使用者，我更关心一个实际问题：能不能理解复杂的运维现场，把问题拆清楚，做出可落地的方案，并在上线之后继续对它负责。</p>
              <p>我曾主导基于低代码平台的运维工单系统和固定资产盘点系统，并持续参与它们的运维。公开内容只保留经泛化的职责、流程与方法。这些经历让我逐渐确认，自己真正感兴趣的是技术、流程与人的交界处。</p>
              <p>我的下一阶段方向是 Network Engineering 与 SRE。我正在通过云服务器实验、可复现配置、监控与告警实践、Runbook 和故障复盘补强基础。我不会把这次转向包装成已经完成的故事；这个网站会如实记录它发生的过程。</p>
              <p>工作之外，我也在独立开发新概念英语导学、Git 工具、轻量记账 APK 和聊天记录分析工具。这些项目让我能够从需求、实现到发布，完整地思考一个产品。</p>
              <p>这个网站既是作品集，也是一份持续更新的工作笔记。你可以在这里看到我做过什么、如何思考，以及接下来准备把能力带到哪里。</p>
            </>
          )}
        </div>

        <div className="mt-14 border-y border-paper-line py-9 dark:border-night-line">
          <p className="text-lg leading-8 text-paper-ink dark:text-night-ink">
            {isEnglish
              ? "If you’re looking for someone who understands frontline IT operations, thinks in systems, and is actively growing into Network Engineering and SRE, I’d be glad to talk."
              : "如果你正在寻找一位理解一线 IT 运维、愿意把流程做成产品，并正在向 Network/SRE 成长的人，欢迎联系我。"}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {siteConfig.links.email && (
              <Link href={`mailto:${siteConfig.links.email}`} className="inline-flex min-h-12 items-center bg-paper-ink px-5 text-sm font-medium text-paper dark:bg-night-ink dark:text-night">
                {isEnglish ? "Email me" : "发送邮件"}
              </Link>
            )}
            <Link href={siteConfig.links.github} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center border border-paper-line px-5 text-sm font-medium text-paper-ink hover:border-paper-ink dark:border-night-line dark:text-night-ink dark:hover:border-night-ink">
              GitHub
            </Link>
            {siteConfig.links.resume && (
              <Link href={siteConfig.links.resume} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center border border-paper-line px-5 text-sm font-medium text-paper-ink hover:border-paper-ink dark:border-night-line dark:text-night-ink dark:hover:border-night-ink">
                {isEnglish ? "Résumé" : "简历"}
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
