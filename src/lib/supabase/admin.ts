import { createClient } from "@supabase/supabase-js";

/**
 * Admin (service role) Supabase client.
 * Bypasses Row Level Security — use ONLY in server-side code.
 * Route protection is handled by middleware.ts.
 * NEVER import this in client components.
 */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
