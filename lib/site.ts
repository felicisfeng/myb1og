const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
const buttondownUsername = process.env.NEXT_PUBLIC_BUTTONDOWN_USERNAME?.trim() || null;
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null;
const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL?.trim() || null;
const linkedInUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || null;

export const siteConfig = {
  name: "Ziya",
  title: "Ziya — IT Operations, Network & SRE",
  author: "Ziya",
  url: configuredUrl || "https://myb1og.vercel.app",
  description:
    "IT operations, internal systems, Network & SRE practice, and independent builds by Ziya.",
  descriptionZh:
    "Ziya 的个人作品集与工作笔记：IT 运维、内部系统、Network & SRE 实践，以及独立开发。",
  role: "IT Coordinator",
  direction: "Network Engineering & SRE",
  links: {
    github: "https://github.com/felicisfeng",
    linkedin: linkedInUrl,
    email: contactEmail,
    resume: resumeUrl,
  },
  newsletter: {
    name: "Ops & Build Notes",
    username: buttondownUsername,
    actionUrl: buttondownUsername
      ? `https://buttondown.com/api/emails/embed-subscribe/${buttondownUsername}`
      : null,
    archiveUrl: buttondownUsername ? `https://buttondown.com/${buttondownUsername}` : null,
  },
  feedPath: "/rss.xml",
} as const;

export function absoluteUrl(pathname = "/") {
  return new URL(pathname, `${siteConfig.url}/`).toString();
}
