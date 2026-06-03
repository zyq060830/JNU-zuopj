import Link from "next/link";

import { login, signup } from "./actions";
import { hasEnvVars } from "@/lib/supabase/env";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-100 p-6">
      <div className="w-full max-w-md rounded-2xl border border-cyan-200/60 bg-white/80 p-8 shadow-xl backdrop-blur">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-sky-800">登录 / 注册</h1>
          <p className="mt-1 text-sm text-slate-500">
            海外利益保护智能决策支持系统
          </p>
        </div>

        {!hasEnvVars && (
          <div className="mb-5 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
            ⚠️ 还没有连接 Supabase。请先在项目根目录创建{" "}
            <code className="rounded bg-amber-100 px-1">.env.local</code>{" "}
            文件并填入配置（参考{" "}
            <code className="rounded bg-amber-100 px-1">.env.local.example</code>
            ），然后重启开发服务器。
          </div>
        )}

        {params.error && (
          <div className="mb-5 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {params.error}
          </div>
        )}

        {params.message && (
          <div className="mb-5 rounded-lg border border-green-300 bg-green-50 p-3 text-sm text-green-700">
            {params.message}
          </div>
        )}

        <form className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm font-medium text-slate-700">
              邮箱
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-700"
            >
              密码
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="至少 6 位"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            />
          </div>

          <div className="mt-2 flex gap-3">
            <button
              formAction={login}
              className="flex-1 rounded-lg bg-sky-600 px-4 py-2 font-medium text-white transition hover:bg-sky-700 disabled:opacity-50"
            >
              登录
            </button>
            <button
              formAction={signup}
              className="flex-1 rounded-lg border border-sky-600 px-4 py-2 font-medium text-sky-700 transition hover:bg-sky-50"
            >
              注册
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          <Link href="/" className="text-sky-600 hover:underline">
            ← 返回首页
          </Link>
        </p>
      </div>
    </main>
  );
}
