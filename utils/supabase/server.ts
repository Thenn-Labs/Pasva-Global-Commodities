import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

function hasSupabaseConfig() {
  return (
    Boolean(supabaseUrl && supabaseKey) &&
    supabaseUrl !== "your_supabase_project_url" &&
    supabaseKey !== "your_supabase_publishable_key"
  );
}

// Minimal read-only fallback when Supabase env vars are not configured locally.
function createFallbackClient() {
  const emptyResult = { data: null, error: null };
  const builder: Record<string, unknown> = {
    select: () => builder,
    eq: () => builder,
    neq: () => builder,
    order: () => builder,
    limit: () => builder,
    maybeSingle: async () => emptyResult,
    single: async () => emptyResult,
    then: (resolve: (value: typeof emptyResult) => unknown) => Promise.resolve(emptyResult).then(resolve),
  };
  return {
    from: () => builder,
    auth: {
      getUser: async () => ({ data: { user: null }, error: null }),
    },
  } as unknown as ReturnType<typeof createServerClient>;
}

export const createClient = async () => {
  if (!hasSupabaseConfig()) {
    return createFallbackClient();
  }

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl!, supabaseKey!, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(
        cookiesToSet: { name: string; value: string; options: CookieOptions }[]
      ) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Called from a Server Component; middleware handles session refresh.
        }
      },
    },
  });
};
