# Ziya — IT Operations, Network & SRE

这是 Ziya 的个人主页、项目作品集和技术写作站。它面向两个目标：让招聘者快速了解真实的工作能力，也让读者通过文章、RSS 和 Newsletter 持续找到我。

## 为什么保留静态站

这个项目不需要废除。对个人品牌站来说，静态导出更合适：页面加载快、攻击面小、成本低，文章和项目内容也天然适合版本管理。表单提交给外部 Newsletter 服务，公开站点本身不保存访客数据。

2 核 4G 云服务器更适合作为独立的 Network/SRE Lab，用来展示监控、日志、自动化部署、故障演练和复盘。即使实验服务出问题，公开主页仍然可访问。

## 已有能力

- 中英双语的首页、关于、作品、Newsletter 和隐私页
- 按工作场景组织的匿名企业案例，以及独立开发项目
- MDX 写作、标签、归档、阅读时间和代码高亮
- `/rss.xml`、`sitemap.xml`、`robots.txt` 和完整的分享卡片元数据
- Buttondown Newsletter 渐进增强：未配置时自动展示 RSS 订阅入口
- `output: "export"` 静态导出，可部署到 Vercel、对象存储或 Nginx
- JSON-LD、canonical、hreflang、Open Graph 和 Twitter Card

## 本地运行

需要 Node.js 20.9+；仓库已固定 pnpm 11.2.2。

```bash
pnpm install
pnpm dev
```

发布前检查：

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

`pnpm build` 会将完整静态站输出到 `out/`，`pnpm start` 用本地静态服务器预览它。

## 配置

复制 `.env.example` 为 `.env.local`，按需填写：

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-domain.example
NEXT_PUBLIC_BUTTONDOWN_USERNAME=your-buttondown-username
NEXT_PUBLIC_CONTACT_EMAIL=you@example.com
NEXT_PUBLIC_RESUME_URL=https://your-domain.example/resume.pdf
NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/your-name
```

只有 `NEXT_PUBLIC_SITE_URL` 建议在正式上线前必填。Newsletter 用户名、邮箱、简历和 LinkedIn 都是可选项；缺少时相应入口不会显示，RSS 始终可用。

## 写一篇文章

在 `content/writing/` 新建 `.mdx`：

```mdx
---
title: "文章标题"
description: "一段适合搜索和分享的摘要。"
date: "2026-09-04"
category: "Operations"
lang: "zh"
tags: ["SRE", "Operations"]
---

正文从这里开始。
```

支持子目录；文件路径会成为文章 URL。英文原文把 `lang` 改为 `en`。

## 主要目录

```text
app/(zh)/                 中文页面（URL 不带语言前缀）
app/(en)/en/              英文关键页面
app/rss.xml/              RSS 生成入口
components/               页面与订阅组件
content/writing/          MDX 文章
lib/site.ts               站点身份和外部链接配置
lib/work.ts               双语项目/案例数据
public/og.png             社交分享卡片
```

完整上线步骤见 [DEPLOYMENT.md](./DEPLOYMENT.md)。
