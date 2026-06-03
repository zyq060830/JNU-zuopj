import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// 在「服务器端」（页面渲染、Server Action 等）使用的 Supabase 客户端。
// 它通过 cookie 来记住"当前是谁登录了"。
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // 在 Server Component 里调用 setAll 会被忽略，这是正常的。
            // 只要有 middleware 在刷新会话，就没问题。
          }
        },
      },
    },
  );
}
