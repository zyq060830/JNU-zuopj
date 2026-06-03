import { type EmailOtpType } from "@supabase/supabase-js";
import { type NextRequest, NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

// 用户点击注册确认邮件里的链接后，会跳到这里。
// 我们在这里把链接里的一次性 token 换成正式的登录会话。
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = searchParams.get("next") ?? "/dashboard";

  if (token_hash && type) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });
    if (!error) {
      return NextResponse.redirect(new URL(next, request.url));
    }
  }

  // 验证失败就回登录页并提示。
  return NextResponse.redirect(
    new URL(
      `/login?error=${encodeURIComponent("邮箱确认链接无效或已过期，请重新登录。")}`,
      request.url,
    ),
  );
}
