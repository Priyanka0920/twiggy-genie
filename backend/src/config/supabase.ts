
import { createClient } from "@supabase/supabase-js";
import { env } from "./env.js";

function initializeSupabase() {
  if (
    !env.SUPABASE_URL ||
    !env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    console.warn(
      "Supabase credentials are not configured yet."
    );

    return null;
  }

  return createClient(
    env.SUPABASE_URL,
    env.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

export const supabase = initializeSupabase();

export function getSupabase() {
  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Check environment variables."
    );
  }

  return supabase;
}
