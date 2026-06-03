# 部署说明

本文档基于当前项目结构编写，适用于这个 Next.js App Router + Tailwind CSS + MDX 个人博客。

## 项目概况

- 框架：Next.js App Router
- 包管理器：pnpm
- 内容目录：`content/writing/*.mdx`
- 站点配置：`lib/site.ts`
- 生产构建命令：`pnpm build`
- 生产启动命令：`pnpm start`

上线前建议先修改：

```ts
// lib/site.ts
export const siteConfig = {
  name: "myb1og",
  author: "Ziya",
  url: "https://你的正式域名",
  description: "A quiet bilingual notebook for essays, code, and inward weather.",
  intro: "一个安静的个人博客，记录技术、阅读，以及穿过日常的细小光线。",
};
```

`siteConfig.url` 会影响 canonical URL、Open Graph、`sitemap.xml` 和 `robots.txt`。

## 本地发布前检查

```bash
pnpm install
pnpm build
pnpm start
```

然后访问：

```text
http://localhost:3000
```

如果只想做类型检查：

```bash
./node_modules/.bin/tsc --noEmit
```

## 部署到 Vercel

Vercel 是本项目最推荐的部署方式。原因是 Vercel 对 Next.js 支持最完整，默认支持 App Router、静态预渲染、路由、图片优化、缓存和自动 HTTPS，维护成本最低。

### 方式一：Git 仓库自动部署

1. 将项目推送到 GitHub、GitLab 或 Bitbucket。
2. 登录 Vercel。
3. 点击 `Add New Project`，导入该仓库。
4. Framework Preset 选择 `Next.js`。
5. Root Directory 保持项目根目录。
6. Build and Output Settings 通常保持默认：
   - Install Command：`pnpm install`
   - Build Command：`pnpm build`
   - Output Directory：留空，使用 Next.js 默认输出
7. 点击 Deploy。

部署完成后，在 Vercel 项目设置里绑定自定义域名。绑定域名后，记得把 `lib/site.ts` 中的 `siteConfig.url` 改成正式域名并重新部署。

### 方式二：Vercel CLI 部署

安装并登录：

```bash
pnpm dlx vercel login
```

预览部署：

```bash
pnpm dlx vercel
```

生产部署：

```bash
pnpm dlx vercel --prod
```

### Vercel 注意事项

- 本项目目前不需要环境变量。
- 每次新增或修改 `content/writing/*.mdx` 后，需要重新部署。
- `app/sitemap.ts` 会自动根据文章生成 sitemap。
- 如果绑定了正式域名，一定同步更新 `lib/site.ts` 的 `url`。

## 部署到云主机

云主机适合你想完全掌控服务器、日志、Nginx、证书和发布流程的情况。推荐使用 Ubuntu 22.04/24.04 + Node.js 20 LTS 或更高版本。

### 1. 准备服务器环境

创建部署用户：

```bash
sudo adduser deploy
sudo usermod -aG sudo deploy
```

安装 Node.js 后启用 pnpm：

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

确认版本：

```bash
node -v
pnpm -v
```

### 2. 拉取代码并构建

```bash
sudo mkdir -p /var/www/myb1og
sudo chown -R deploy:deploy /var/www/myb1og
cd /var/www/myb1og
git clone <你的仓库地址> .
pnpm install --frozen-lockfile
pnpm build
```

生产启动测试：

```bash
PORT=3000 pnpm start
```

访问：

```text
http://服务器IP:3000
```

### 3. 使用 systemd 托管进程

创建服务文件：

```bash
sudo nano /etc/systemd/system/myb1og.service
```

写入：

```ini
[Unit]
Description=myb1og Next.js blog
After=network.target

[Service]
Type=simple
User=deploy
WorkingDirectory=/var/www/myb1og
Environment=NODE_ENV=production
Environment=PORT=3000
ExecStart=/usr/bin/bash -lc 'pnpm start'
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

启动并设置开机自启：

```bash
sudo systemctl daemon-reload
sudo systemctl enable myb1og
sudo systemctl start myb1og
sudo systemctl status myb1og
```

查看日志：

```bash
journalctl -u myb1og -f
```

### 4. 使用 Nginx 反向代理

安装 Nginx：

```bash
sudo apt update
sudo apt install nginx
```

创建站点配置：

```bash
sudo nano /etc/nginx/sites-available/myb1og
```

示例配置：

```nginx
server {
    listen 80;
    server_name example.com www.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

启用配置：

```bash
sudo ln -s /etc/nginx/sites-available/myb1og /etc/nginx/sites-enabled/myb1og
sudo nginx -t
sudo systemctl reload nginx
```

### 5. 配置 HTTPS

使用 Certbot：

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d www.example.com
```

证书会自动续期，可以检查：

```bash
sudo systemctl status certbot.timer
```

### 6. 后续更新流程

每次更新代码或文章后：

```bash
cd /var/www/myb1og
git pull
pnpm install --frozen-lockfile
pnpm build
sudo systemctl restart myb1og
```

确认服务：

```bash
curl -I http://127.0.0.1:3000
curl -I https://example.com
```

## 可选：PM2 托管

如果你更熟悉 PM2，也可以不用 systemd：

```bash
pnpm install --global pm2
pm2 start "pnpm start" --name myb1og
pm2 save
pm2 startup
```

更新时：

```bash
git pull
pnpm install --frozen-lockfile
pnpm build
pm2 restart myb1og
```

systemd 更贴近 Linux 原生服务管理；PM2 更适合习惯 Node.js 运维工具链的场景。

## 可选：Docker 部署

如果云主机上已有 Docker，可以使用容器化部署。当前项目没有内置 Dockerfile，可按需新增：

```dockerfile
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN corepack enable && pnpm build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/content ./content
COPY --from=builder /app/next.config.ts ./next.config.ts
EXPOSE 3000
CMD ["sh", "-lc", "corepack enable && pnpm start"]
```

构建并运行：

```bash
docker build -t myb1og .
docker run -d --name myb1og -p 3000:3000 myb1og
```

生产环境仍建议在 Docker 前面放 Nginx 或云厂商负载均衡。

## 常见问题

### 修改文章后为什么线上没变化？

文章来自 `content/writing/*.mdx`，属于构建期内容。修改文章后需要重新执行 `pnpm build` 并重新部署。

### sitemap 里的域名不对？

检查 `lib/site.ts` 的 `siteConfig.url`。

### 云主机能不能直接暴露 3000 端口？

不推荐。生产环境建议用 Nginx 或云厂商网关代理到 `127.0.0.1:3000`。

### 是否需要数据库？

当前 MVP 不需要。文章、页面和 SEO 数据都来自本地文件与代码。

### 是否需要配置环境变量？

当前项目不需要。后续如果接入搜索、评论、订阅表单或分析服务，再添加 `.env.local` 和平台环境变量。

## 参考链接

- Vercel Next.js 平台说明：https://vercel.com/frameworks/nextjs
- Next.js 自托管指南：https://nextjs.org/docs/app/guides/self-hosting
- Next.js 生产检查建议：https://nextjs.org/docs/pages/guides/production-checklist
