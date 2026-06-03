import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

// 这是 Next.js 16 的 "proxy" 约定（它取代了旧版的 middleware.ts，作用完全一样）：
// 每次请求都会先经过这里，用来刷新 Supabase 登录会话、拦截未登录访问。
export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * 匹配所有页面请求，但排除以下静态资源，避免不必要的运行：
     * - _next/static（构建产物）
     * - _next/image（图片优化）
     * - favicon.ico（网站图标）
     * - 常见图片格式
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
