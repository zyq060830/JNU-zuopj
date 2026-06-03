import { createBrowserClient } from "@supabase/ssr";

// 在「浏览器端」（也就是用户的浏览器里运行的代码，比如点击按钮时）使用的 Supabase 客户端。
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
