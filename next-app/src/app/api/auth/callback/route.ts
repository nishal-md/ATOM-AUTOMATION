import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error && data?.user) {
      // Google OAuth succeeded. Now, sync/provision the user to our backend.
      try {
        const backendUrl = process.env.INTERNAL_API_URL || "http://localhost:8000";
        const fullName = data.user.user_metadata?.full_name || data.user.user_metadata?.name || "";
        await fetch(`${backendUrl}/api/v1/gym`, {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${process.env.INTERNAL_SERVICE_SECRET}`,
            "X-User-ID": data.user.id,
            "X-User-Email": data.user.email || "",
            "X-User-Name": fullName,
            "Content-Type": "application/json",
          },
        });
      } catch (e) {
        console.error("Failed to auto-sync Google user in backend:", e);
      }
      return NextResponse.redirect(`${origin}${next}`);
    } else {
      console.error("Exchange code error:", error);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=Authentication failed`);
}
