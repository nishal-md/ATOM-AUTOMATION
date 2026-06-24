import { createClient } from "@/utils/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const fullName = user.user_metadata?.full_name || user.user_metadata?.name || "";
    const response = await fetch(
      `${process.env.INTERNAL_API_URL}/api/v1/gym`,
      {
        headers: {
          "Authorization": `Bearer ${process.env.INTERNAL_SERVICE_SECRET}`,
          "X-User-ID": user.id,
          "X-User-Email": user.email || "",
          "X-User-Name": fullName,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const err = await response.json();
      return NextResponse.json(err, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Proxy GET /api/user error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

const gymUpdateSchema = z.object({
  gym_name: z.string().min(1, "Gym name is required").optional(),
  owner_name: z.string().min(1, "Owner name is required").optional(),
  phone: z.string().optional(),
});

export async function PUT(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = gymUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${process.env.INTERNAL_API_URL}/api/v1/gym`,
      {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${process.env.INTERNAL_SERVICE_SECRET}`,
          "X-User-ID": user.id,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsed.data),
      }
    );

    if (!response.ok) {
      const err = await response.json();
      return NextResponse.json(err, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Proxy PUT /api/user error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
