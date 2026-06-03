import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import { hasEnvVars } from "@/lib/supabase/env";

export default async function Home() {
  let userEmail: string | null = null;

  // 已配置 Supabase 时，顺便看看当前是不是已经登录了。
  if (hasEnvVars) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    userEmail = user?.email ?? null;
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-100 p-6">
      <div className="w-full max-w-2xl text-center">
        <h1 className="text-3xl font-bold text-sky-800 sm:text-4xl">
          海外利益保护智能决策支持系统
        </h1>
        <p className="mt-3 text-slate-600">
          Next.js + Supabase · 用户登录与数据存储
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          {!hasEnvVars ? (
            <div className="w-full rounded-xl border border-amber-300 bg-amber-50 p-5 text-left text-sm text-amber-900">
              <p className="font-semibold">第 0 步：连接 Supabase（还没完成）</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                <li>
                  打开{" "}
                  <a
                    className="text-sky-700 underline"
                    href="https://supabase.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    supabase.com
                  </a>{" "}
                  注册并新建一个项目。
                </li>
                <li>
                  在 Project Settings → API 里复制{" "}
                  <code className="rounded bg-amber-100 px-1">Project URL</code>{" "}
                  和{" "}
                  <code className="rounded bg-amber-100 px-1">anon public</code>{" "}
                  key。
                </li>
                <li>
                  在项目根目录新建{" "}
                  <code className="rounded bg-amber-100 px-1">.env.local</code>{" "}
                  文件（参考{" "}
                  <code className="rounded bg-amber-100 px-1">
                    .env.local.example
                  </code>
                  ）填入这两个值。
                </li>
                <li>重启开发服务器，这条提示就会消失。</li>
              </ol>
              <p className="mt-2">
                详细图文步骤见{" "}
                <code className="rounded bg-amber-100 px-1">
                  docs/新手指南-Supabase配置.md
                </code>
                。
              </p>
            </div>
          ) : userEmail ? (
            <>
              <p className="text-slate-700">
                你已登录为{" "}
                <span className="font-medium text-sky-700">{userEmail}</span>
              </p>
              <Link
                href="/dashboard"
                className="rounded-lg bg-sky-600 px-6 py-3 font-medium text-white transition hover:bg-sky-700"
              >
                进入控制台 →
              </Link>
            </>
          ) : (
            <>
              <p className="text-slate-700">Supabase 已连接，可以开始登录了。</p>
              <Link
                href="/login"
                className="rounded-lg bg-sky-600 px-6 py-3 font-medium text-white transition hover:bg-sky-700"
              >
                登录 / 注册 →
              </Link>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
