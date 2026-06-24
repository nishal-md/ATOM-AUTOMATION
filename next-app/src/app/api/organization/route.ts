import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const backendUrl = process.env.INTERNAL_API_URL || "http://localhost:8000";
    const response = await fetch(
      `${backendUrl}/api/v1/gym`,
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
      const err = await response.json().catch(() => ({ error: "Failed to fetch organization" }));
      return NextResponse.json(err, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Proxy GET /api/organization error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const backendUrl = process.env.INTERNAL_API_URL || "http://localhost:8000";
    
    // In our backend, GymUpdateRequest models the fields: gym_name, owner_name, phone.
    // Let's forward them.
    const response = await fetch(
      `${backendUrl}/api/v1/gym`,
      {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${process.env.INTERNAL_SERVICE_SECRET}`,
          "X-User-ID": user.id,
          "X-User-Email": user.email || "",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    if (!response.ok) {
      const err = await response.json().catch(() => ({ error: "Failed to update organization" }));
      return NextResponse.json(err, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Proxy PUT /api/organization error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
