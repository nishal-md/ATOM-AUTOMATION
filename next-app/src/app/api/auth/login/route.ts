import { createClient } from "@/utils/supabase/server";
import { createAdminClient } from "@/utils/supabase/admin";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

interface LockoutEntry {
  failedAttempts: number;
  lockoutUntil: number | null;
  lastAttemptTime: number;
}

// In-memory lockout cache persisted in the module scope
const lockoutCache = new Map<string, LockoutEntry>();

const loginSchema = z.object({
  email: z.string().email("Invalid email format").min(3).max(100),
  password: z.string().min(8, "Password must be at least 8 characters").max(100),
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
    
    // Sanitize all inputs to strip HTML tags, script tags, and special characters
    const emailInput = typeof body.email === "string" ? sanitizeInput(body.email) : "";
    const passwordInput = typeof body.password === "string" ? sanitizeInput(body.password) : "";

    // Validate schema
    const parsed = loginSchema.safeParse({ email: emailInput, password: passwordInput });

    if (!parsed.success) {
      console.warn("Login validation failure server-side:", parsed.error.flatten());
      return NextResponse.json(
        { error: "Incorrect email or password" },
        { status: 401 }
      );
    }

    const { email, password } = parsed.data;

    // Check account lockout
    const now = Date.now();
    const entry = lockoutCache.get(email);

    if (entry && entry.lockoutUntil && now < entry.lockoutUntil) {
      console.warn(`Blocked login attempt for locked account: ${email}`);
      return NextResponse.json(
        { error: "Incorrect email or password" },
        { status: 401 }
      );
    }

    // Apply progressive delay
    if (entry && entry.failedAttempts > 0) {
      const delayMs = Math.min(10000, Math.pow(2, entry.failedAttempts - 1) * 1000);
      console.info(`Applying progressive delay of ${delayMs}ms for ${email}`);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      console.warn(`Failed login attempt for ${email}. Error: ${error?.message || "No user data"}`);
      
      const currentEntry = lockoutCache.get(email) || {
        failedAttempts: 0,
        lockoutUntil: null,
        lastAttemptTime: 0,
      };

      currentEntry.failedAttempts += 1;
      currentEntry.lastAttemptTime = Date.now();

      if (currentEntry.failedAttempts >= 5) {
        currentEntry.lockoutUntil = Date.now() + 15 * 60 * 1000; // 15 mins lockout
        console.warn(`Account locked for ${email} until ${new Date(currentEntry.lockoutUntil).toISOString()}`);
        
        // Trigger automated password reset email on lockout
        try {
          const supabaseAdmin = createAdminClient();
          await supabaseAdmin.auth.resetPasswordForEmail(email, {
            redirectTo: `${request.nextUrl.origin}/reset-password`,
          });
          console.info(`Sent lockout notification / reset password email to ${email}`);
        } catch (resetErr) {
          console.error(`Failed to send reset email on lockout:`, resetErr);
        }
      }

      lockoutCache.set(email, currentEntry);

      return NextResponse.json(
        { error: "Incorrect email or password" },
        { status: 401 }
      );
    }

    // Successful login - clear tracking
    lockoutCache.delete(email);

    return NextResponse.json({
      user: {
        id: data.user.id,
        email: data.user.email,
      },
    });
  } catch (err) {
    console.error("Login route error:", err);
    return NextResponse.json(
      { error: "Incorrect email or password" },
      { status: 401 }
    );
  }
}
