import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

function createSafeClient(): SupabaseClient {
  const url = supabaseUrl || "https://missing-supabase-config.invalid";
  const key = supabasePublishableKey || "sb_publishable_missing-config";
  return createClient(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
}

export const supabase: SupabaseClient = createSafeClient();

export function getSupabaseUrl(): string {
  return supabaseUrl ?? "";
}
