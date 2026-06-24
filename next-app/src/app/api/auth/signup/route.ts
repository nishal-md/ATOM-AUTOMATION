import { createAdminClient } from "@/utils/supabase/admin";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const signupSchema = z.object({
  email: z.string().email("Invalid email format").min(3).max(100),
  password: z.string().min(8, "Password must be at least 8 characters").max(100),
  business_name: z.string().min(1, "Business name is required").max(100),
});

function sanitizeInput(val: string): string {
  if (typeof val !== "string") return "";
  // Strip HTML and script tags
  let sanitized = val.replace(/<\/?[^>]+(>|$)/g, "");
  sanitized = sanitized.replace(/script/gi, "");
  // Strip special characters commonly used in injection attacks
  sanitized = sanitized.replace(/[<>"'`;&\\]/g, "");
  return sanitized.trim();
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Sanitize all inputs
    const emailInput = typeof body.email === "string" ? sanitizeInput(body.email) : "";
    const passwordInput = typeof body.password === "string" ? sanitizeInput(body.password) : "";
    const businessNameInput = typeof body.business_name === "string" ? sanitizeInput(body.business_name) : "";

    // Validate schema
    const parsed = signupSchema.safeParse({
      email: emailInput,
      password: passwordInput,
      business_name: businessNameInput,
    });

    if (!parsed.success) {
      console.warn("Signup validation failure server-side:", parsed.error.flatten());
      return NextResponse.json(
        { error: "Invalid registration details" },
        { status: 400 }
      );
    }

    const { email, password, business_name } = parsed.data;

    // Step 1: Create user in Supabase Auth using admin client (auto-confirming email)
    const supabaseAdmin = createAdminClient();
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

    if (authError || !authData.user) {
      console.warn(`Signup Auth Error: ${authError?.message || "No user data"}`);
      
      // Do not confirm whether an email already exists
      const isAlreadyRegistered = 
        authError?.message?.toLowerCase().includes("exists") ||
        authError?.message?.toLowerCase().includes("registered") ||
        authError?.status === 400;

      if (isAlreadyRegistered) {
        return NextResponse.json({
          message: "Registration successful. You can now log in.",
        });
      }

      return NextResponse.json(
        { error: "Registration failed. Please try again." },
        { status: 400 }
      );
    }

    const userId = authData.user.id;

    // Step 2: Call FastAPI Backend to provision the user and gym profile (using the shared secret)
    const backendUrl = process.env.INTERNAL_API_URL || "http://localhost:8000";
    const provisionResponse = await fetch(`${backendUrl}/api/v1/gym`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${process.env.INTERNAL_SERVICE_SECRET}`,
        "X-User-ID": userId,
        "X-User-Email": email,
        "Content-Type": "application/json",
      },
    });

    if (provisionResponse.ok) {
      // Step 3: Update Gym name to the business_name provided during signup
      await fetch(`${backendUrl}/api/v1/gym`, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${process.env.INTERNAL_SERVICE_SECRET}`,
          "X-User-ID": userId,
          "X-User-Email": email,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          gym_name: business_name,
          owner_name: business_name,
        }),
      });
    } else {
      const errText = await provisionResponse.text();
      console.error("Backend provisioning failed:", errText);
    }

    return NextResponse.json({
      message: "Registration successful. You can now log in.",
    });
  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json(
      { error: "Registration failed. Please try again." },
      { status: 500 }
    );
  }
}
