import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Privacy",
  description: "本站如何处理访问数据与邮件订阅信息。",
  path: "/privacy",
  translations: { "zh-CN": "/privacy", en: "/en/privacy", "x-default": "/privacy" },
});

export default function PrivacyPage() {
  return (
    <article className="prose prose-paper max-w-measure pb-12 pt-16 dark:prose-invert sm:pt-24">
      <p className="text-sm tracking-[0.18em] text-paper-soft dark:text-night-soft">PRIVACY</p>
      <h1>隐私说明</h1>
      <p>本站是一份静态个人作品集与工作笔记，不提供账号系统，也不在站内数据库保存访客资料。</p>
      <h2>邮件订阅</h2>
      <p>邮件订阅由 Buttondown 处理。提交邮箱后，你需要通过确认邮件完成双重确认，并可以随时使用邮件中的退订链接。本站不会收到或保存你的邮箱密码。</p>
      <h2>访问统计</h2>
      <p>站点可能使用部署平台提供的聚合访问统计，用来了解哪些内容被阅读；不会主动把邮箱、姓名、公司或自由文本发送到分析服务。</p>
      <h2>外部链接</h2>
      <p>点击 GitHub、Buttondown 等外部链接后，将适用对应服务自己的隐私政策。</p>
      {siteConfig.links.email ? (
        <p>如需查询或删除与订阅有关的信息，请通过 <Link href={`mailto:${siteConfig.links.email}`}>邮件联系我</Link>。</p>
      ) : (
        <p>如需管理订阅，请使用 Buttondown 邮件中的管理或退订链接。</p>
      )}
    </article>
  );
}
