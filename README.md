# 海外利益保护智能决策支持系统

基于 **Next.js（App Router）+ Supabase** 搭建的 Web 应用，已内置「用户注册 / 登录 / 退出」和受保护页面，后续可在此基础上扩展「数据存储」。

> 如果你是初学者，请直接看 👉 [`docs/新手指南-Supabase配置.md`](docs/新手指南-Supabase配置.md)，里面有手把手的图文步骤。

## 快速开始

```bash
# 1. 安装依赖（首次）
npm install

# 2. 配置 Supabase 密钥：复制示例文件并填入你自己的值
cp .env.local.example .env.local
#    然后编辑 .env.local，填入 NEXT_PUBLIC_SUPABASE_URL 和 NEXT_PUBLIC_SUPABASE_ANON_KEY

# 3. 启动开发服务器
npm run dev
```

访问 http://localhost:3000 。

## 需要的环境变量

| 变量名 | 说明 | 在哪里找 |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 项目地址 | Supabase 后台 → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 公开匿名密钥 | 同上页面 → Project API keys → `anon` `public` |

这两个值放在项目根目录的 `.env.local` 文件里（该文件已被 `.gitignore` 忽略，不会上传）。

## 目录结构（关键部分）

```
app/
  page.tsx              首页（含连接状态提示）
  login/page.tsx        登录 / 注册页面
  login/actions.ts      登录 / 注册 / 退出的服务端逻辑
  dashboard/page.tsx    登录后才能看的控制台（受保护）
  auth/confirm/route.ts 处理注册确认邮件链接
lib/supabase/
  client.ts             浏览器端 Supabase 客户端
  server.ts             服务端 Supabase 客户端
  middleware.ts         会话刷新 + 访问拦截逻辑
  env.ts                判断是否已配置 Supabase
proxy.ts                Next.js 16 入口（旧称 middleware），每次请求刷新会话
docs/                   新手指南 & 原始 HTML 演示
```

## 常用命令

```bash
npm run dev     # 本地开发
npm run build   # 生产构建
npm run start   # 运行生产构建
npm run lint    # 代码检查
```

## 技术栈

- Next.js 16（App Router）+ React 19 + TypeScript
- Tailwind CSS v4
- Supabase（`@supabase/ssr` + `@supabase/supabase-js`）
