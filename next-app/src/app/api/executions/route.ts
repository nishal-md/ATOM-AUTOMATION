import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const status = searchParams.get("status") || "";
  const workflow_id = searchParams.get("workflow_id") || "";
  const start_date = searchParams.get("start_date") || "";
  const end_date = searchParams.get("end_date") || "";
  const page = searchParams.get("page") || "1";
  const limit = searchParams.get("limit") || "10";

  let queryParams = `search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}&page=${page}&limit=${limit}`;
  if (workflow_id) queryParams += `&workflow_id=${workflow_id}`;
  if (start_date) queryParams += `&start_date=${start_date}`;
  if (end_date) queryParams += `&end_date=${end_date}`;

  try {
    const backendUrl = process.env.INTERNAL_API_URL || "http://localhost:8000";
    const response = await fetch(
      `${backendUrl}/api/v1/executions?${queryParams}`,
      {
        headers: {
          "Authorization": `Bearer ${process.env.INTERNAL_SERVICE_SECRET}`,
          "X-User-ID": user.id,
          "X-User-Email": user.email || "",
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const err = await response.json().catch(() => ({ error: "Failed to fetch executions" }));
      return NextResponse.json(err, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Proxy GET /api/executions error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
