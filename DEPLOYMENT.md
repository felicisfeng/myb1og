# 部署与运营说明

这个站点采用 Next.js App Router，但生产结果是纯静态文件。推荐架构是：

```text
访客 / 搜索引擎 / RSS 阅读器
              |
       Vercel + 自定义域名
              |
       静态 HTML / CSS / JS

2 核 4G 云服务器（独立）
  Network/SRE Lab、监控、日志、自动化和实验项目
```

这样公开站点稳定且几乎免维护，云服务器则成为作品的一部分，而不是主页的单点故障。

## 1. 上线前配置

本地复制环境变量模板：

```bash
cp .env.example .env.local
```

推荐填写：

```dotenv
NEXT_PUBLIC_SITE_URL=https://your-domain.example
NEXT_PUBLIC_BUTTONDOWN_USERNAME=your-buttondown-username
NEXT_PUBLIC_CONTACT_EMAIL=you@example.com
NEXT_PUBLIC_RESUME_URL=https://your-domain.example/resume.pdf
NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/your-name
```

- `NEXT_PUBLIC_SITE_URL`：决定 canonical、RSS、sitemap 和分享链接，正式域名确定后必须配置。
- `NEXT_PUBLIC_BUTTONDOWN_USERNAME`：配置后订阅表单直接提交到 Buttondown；不配置时页面只展示 RSS。
- 其余三项可选，缺失时对应链接自动隐藏。

不要把 `.env.local` 提交进 Git。所有 `NEXT_PUBLIC_` 值都会出现在浏览器可访问的构建结果里，所以这里只能放公开信息。

## 2. 发布前验证

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

浏览 `http://localhost:3000`，重点检查：

- 中文与英文首页、About、Work、Newsletter
- `/rss.xml`、`/sitemap.xml`、`/robots.txt`
- 一篇中文文章、一篇英文文章和含中文名称的标签页
- 分享卡片、邮箱、简历、GitHub 和 LinkedIn 链接

## 3. 部署到 Vercel（推荐）

### 通过 Git 自动部署

1. 将仓库推送到 GitHub。
2. 在 Vercel 选择 **Add New Project** 并导入仓库。
3. Framework Preset 使用 **Next.js**。
4. Install Command 使用 `pnpm install --frozen-lockfile`，Build Command 使用 `pnpm build`。
5. 在 Project Settings → Environment Variables 添加上面的公开配置。
6. 部署并绑定自定义域名。
7. 把正式域名同时写入 `NEXT_PUBLIC_SITE_URL`，重新部署一次。

项目中的 `vercel.json` 已配置基础安全响应头。构建使用 `output: "export"`，Vercel 会发布静态结果，不需要常驻 Node.js 进程。

### 通过 CLI

```bash
pnpm dlx vercel login
pnpm dlx vercel
pnpm dlx vercel --prod
```

首次运行会要求关联 Vercel 项目。生产部署前仍应在 Vercel 后台配置环境变量和域名。

## 4. Newsletter 与 RSS

RSS 无需账号：部署后地址为 `https://你的域名/rss.xml`。

Newsletter 推荐按下面顺序启用：

1. 注册 Buttondown，并确定公开 username。
2. 在 Vercel 添加 `NEXT_PUBLIC_BUTTONDOWN_USERNAME`。
3. 重新部署，测试订阅、确认邮件和退订流程。
4. 每月选择 3–5 篇新内容发送一次摘要；不要为追求频率降低内容质量。

订阅表单直接提交给 Buttondown，站点不运行数据库或自建邮件 API。隐私页已经说明这一数据流。

## 5. 自定义域名与搜索收录

域名生效后：

1. 确认 `NEXT_PUBLIC_SITE_URL` 与浏览器最终域名完全一致，包括是否使用 `www`。
2. 在 Google Search Console 和 Bing Webmaster Tools 验证域名。
3. 提交 `https://你的域名/sitemap.xml`。
4. 用真实 URL 测试 Open Graph 分享卡片和 RSS。
5. 保持稳定的文章 URL，不随意改文件路径；确需修改时在托管层添加重定向。

## 6. 2 核 4G 服务器：作为 SRE Lab

不建议把它作为公开主页的唯一生产环境。更有展示价值的做法是运行一套有明确边界的实验环境：

- Caddy 或 Nginx 作为入口，自动 HTTPS
- Docker Compose 承载 2–4 个小服务
- Uptime Kuma 做可用性检查
- Prometheus + Grafana 展示 CPU、内存、磁盘与服务指标
- Loki + Grafana Alloy（或其他受支持采集器）集中日志
- Ansible 或脚本完成可重复部署
- GitHub Actions 只部署实验项目，不直接持有 root 权限
- 定期备份配置并做一次可恢复性演练

2 核 4G 的资源有限。先从 Caddy/Nginx、Uptime Kuma、node_exporter、一个示例应用开始，再按实际余量加入 Grafana 和日志系统。将仪表盘截图脱敏后写成案例，说明目标、约束、监控信号、故障和改进，而不是公开 IP、内网结构、真实资产编号或公司数据。

## 7. 静态文件也可以部署到云服务器

如果以后希望练习自己的发布链路，可以让 Nginx 直接提供 `out/`，无需运行 `pnpm start`：

```bash
pnpm install --frozen-lockfile
pnpm build
rsync -av --delete out/ deploy@server:/var/www/ziya-site/
```

Nginx 示例：

```nginx
server {
    listen 80;
    server_name your-domain.example;
    root /var/www/ziya-site;

    location / {
        try_files $uri $uri.html $uri/ =404;
    }

    location = /404.html {
        internal;
    }
}
```

`rsync --delete` 会删除服务器目标目录中构建结果没有的文件，只应对专用的 `/var/www/ziya-site/` 目录使用。公开站点已经在 Vercel 稳定运行后，再把这条链路作为练习会更安全。

## 8. 内容发布节奏

- 首页与 Work：有真实进展时更新，不堆砌未完成项目。
- 深度文章：每月 1–2 篇，优先写问题、判断、实施和复盘。
- Newsletter：每月一次摘要，链接回站内原文。
- 企业案例：始终匿名化；上线前检查截图、文件名、EXIF、域名、IP、人员姓名和业务数据。
- 每季度检查一次断链、过期简历、依赖安全更新和 RSS 是否正常。
