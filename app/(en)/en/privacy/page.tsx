import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Privacy",
  description: "How this site handles analytics and email subscriptions.",
  path: "/en/privacy",
  locale: "en",
  translations: { "zh-CN": "/privacy", en: "/en/privacy", "x-default": "/privacy" },
});

export default function EnglishPrivacyPage() {
  return (
    <article lang="en" className="prose prose-paper max-w-measure pb-12 pt-16 dark:prose-invert sm:pt-24">
      <p className="text-sm tracking-[0.18em] text-paper-soft dark:text-night-soft">PRIVACY</p>
      <h1>Privacy</h1>
      <p>This is a static portfolio and working notebook. It has no account system and does not keep visitor profiles in a site database.</p>
      <h2>Email subscriptions</h2>
      <p>Buttondown manages email subscriptions. Subscribers confirm their address by email and can unsubscribe at any time. This site does not receive or store email passwords.</p>
      <h2>Analytics</h2>
      <p>The site may use aggregate analytics from its hosting provider to understand what gets read. Email addresses, names, employers, and free-form text are not intentionally sent as analytics data.</p>
      <h2>External links</h2>
      <p>GitHub, Buttondown, and other external destinations apply their own privacy policies after you follow a link.</p>
      {siteConfig.links.email ? (
        <p>For privacy questions, <Link href={`mailto:${siteConfig.links.email}`}>email me</Link>.</p>
      ) : (
        <p>To manage a subscription, use the management or unsubscribe link in a Buttondown email.</p>
      )}
    </article>
  );
}
