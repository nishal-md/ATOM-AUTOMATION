import { createClient } from "@supabase/supabase-js";

// This client bypasses RLS — use only in API routes for admin actions
export const createAdminClient = () => {
  if (typeof window !== "undefined") {
    throw new Error("Admin client cannot be used in browser context");
  }
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!
  );
};
