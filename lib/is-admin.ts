import type { SupabaseClient, User } from "@supabase/supabase-js";

// True only for accounts listed in public.admin_users. Logging in alone is not enough.
// Kept free of server-only imports so middleware and the browser can use it too.
export async function isAdmin(supabase: SupabaseClient, user: User | null) {
  if (!user) return false;
  const { data, error } = await supabase.rpc("is_admin");
  if (error) console.error("[auth] is_admin check failed:", error.message);
  return data === true;
}
