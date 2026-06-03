import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { hasEnvVars } from "./env";

// 这个函数会在每次请求时运行，作用是：
// 1）自动刷新用户的登录会话（让登录状态保持有效）；
// 2）把没登录的人挡在受保护页面之外，重定向到 /login。
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  // 如果你还没配置 Supabase，就直接放行，让项目至少能跑起来看到首页提示。
  if (!hasEnvVars) {
    return supabaseResponse;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // 重要：不要在 createServerClient 和 getClaims 之间写任何代码，
  // 否则可能出现难以排查的"用户随机被登出"的问题。
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 没登录的人，访问除首页、/login、/auth 之外的页面时，统一赶去登录页。
  const path = request.nextUrl.pathname;
  const isPublic =
    path === "/" ||
    path.startsWith("/login") ||
    path.startsWith("/auth");

  if (!user && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
