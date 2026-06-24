import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

const PROTECTED_ROUTES = ["/dashboard"];
const AUTH_ROUTES = ["/login", "/signup"];

// Simple in-memory rate limiter for Edge/Next.js middleware
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function isRateLimited(ip: string, route: string, maxAttempts: number, windowMs: number): boolean {
  const key = `${ip}:${route}`;
  const now = Date.now();
  const limitInfo = rateLimitMap.get(key);

  if (!limitInfo) {
    rateLimitMap.set(key, { count: 1, resetTime: now + windowMs });
    return false;
  }

  if (now > limitInfo.resetTime) {
    rateLimitMap.set(key, { count: 1, resetTime: now + windowMs });
    return false;
  }

  limitInfo.count += 1;
  return limitInfo.count > maxAttempts;
}

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const ip = request.headers.get("x-forwarded-for") || "unknown-ip";

  // Rate Limiting on Auth Routes
  if (path.startsWith("/api/auth/login")) {
    if (isRateLimited(ip, "login", 10, 60 * 1000)) {
      return new NextResponse(
        JSON.stringify({ error: "Incorrect email or password" }),
        {
          status: 401,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  } else if (path.startsWith("/api/auth/signup")) {
    if (isRateLimited(ip, "signup", 3, 60 * 60 * 1000)) {
      return new NextResponse(
        JSON.stringify({ error: "Incorrect email or password" }),
        {
          status: 401,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  }

  let supabaseResponse = NextResponse.next({ request });

  // Create Supabase client in Middleware context (reads/writes cookies automatically)
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Validate user session (getUser makes a secure server-side signature check)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isProtected = PROTECTED_ROUTES.some((r) => path.startsWith(r));
  const isAuthRoute = AUTH_ROUTES.some((r) => path.startsWith(r));

  // Redirect logic based on auth status
  if (isProtected && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.searchParams.set("redirectTo", path);
    return NextResponse.redirect(redirectUrl);
  }

  if (isAuthRoute && user) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Inject security headers
  const securityHeaders = [
    { key: "X-DNS-Prefetch-Control", value: "on" },
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
    { key: "X-Frame-Options", value: "SAMEORIGIN" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    {
      key: "Content-Security-Policy",
      value: [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
        "style-src 'self' 'unsafe-inline' fonts.googleapis.com",
        "font-src 'self' fonts.gstatic.com",
        "img-src 'self' data: https:",
        `connect-src 'self' ${process.env.NEXT_PUBLIC_SUPABASE_URL} https://mbimrafortzzlieuoyab.supabase.co`,
      ].join("; "),
    },
  ];

  securityHeaders.forEach(({ key, value }) => {
    supabaseResponse.headers.set(key, value);
  });

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|ico|css|js)$).*)",
  ],
};
