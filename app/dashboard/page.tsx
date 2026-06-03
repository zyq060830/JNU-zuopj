import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { hasEnvVars } from "@/lib/supabase/env";
import { signout } from "../login/actions";

export default async function DashboardPage() {
  // 没配置 Supabase 时，回首页看提示，避免报错。
  if (!hasEnvVars) {
    redirect("/");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 没登录就赶去登录页（中间件也会拦，这里是双保险）。
  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-100 p-6">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-sky-800">控制台</h1>
            <p className="text-sm text-slate-500">你已经成功登录 🎉</p>
          </div>
          <form action={signout}>
            <button className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
              退出登录
            </button>
          </form>
        </header>

        <section className="rounded-2xl border border-cyan-200/60 bg-white/80 p-6 shadow-lg backdrop-blur">
          <h2 className="mb-3 text-lg font-semibold text-slate-800">
            当前登录用户
          </h2>
          <dl className="grid grid-cols-[7rem_1fr] gap-y-2 text-sm">
            <dt className="text-slate-500">邮箱</dt>
            <dd className="text-slate-800">{user.email}</dd>
            <dt className="text-slate-500">用户 ID</dt>
            <dd className="break-all font-mono text-slate-800">{user.id}</dd>
            <dt className="text-slate-500">注册时间</dt>
            <dd className="text-slate-800">
              {new Date(user.created_at).toLocaleString("zh-CN")}
            </dd>
          </dl>

          <p className="mt-6 rounded-lg border border-sky-200 bg-sky-50 p-3 text-sm text-sky-800">
            下一步我们可以在这里读写你自己的数据表（比如保存决策记录）。
            等登录功能你完全跑通了，告诉我，我们就接着做「数据存储」。
          </p>
        </section>
      </div>
    </main>
  );
}
