// 这个小工具用来判断你是否已经在 .env.local 里填好了 Supabase 的配置。
// 在没填好之前，页面会显示友好的提示，而不是直接报错崩溃。
export const hasEnvVars =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
