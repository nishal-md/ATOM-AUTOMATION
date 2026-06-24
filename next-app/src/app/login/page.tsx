"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useApp } from "@/context/AppContext";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/shared/Logo";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid business email address"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { login } = useApp();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      await login(data.email, data.password);
      router.push("/dashboard");
    } catch (e: any) {
      console.error("Login component submission failed:", e);
      setErrorMsg(e.message || "Incorrect email or password");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const supabase = createClient();
      await supabase.auth.resetPasswordForEmail(forgotEmail, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
    } catch (e: any) {
      console.error("Forgot password request completed with error:", e);
    } finally {
      setSuccessMsg("If that email is registered, you'll receive a reset link");
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/api/auth/callback`,
        },
      });
      if (error) throw error;
    } catch (e) {
      console.error("Google authentication failed:", e);
      setErrorMsg("Google Sign-In failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F8FF] py-12 px-6 relative overflow-hidden">
      {/* Visual background glows */}
      <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[30vh] bg-[#FFFFA7]/20 rounded-full filter blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[40vw] h-[30vh] bg-[#D8524B]/5 rounded-full filter blur-[100px] pointer-events-none z-0" />

      {/* Top logo */}
      <div className="mb-8 relative z-10">
        <Logo size="lg" href="/" />
      </div>

      {/* Main card */}
      <div className="w-full max-w-[420px] bg-white border border-gray-150 rounded-3xl p-8 sm:p-10 shadow-sm relative z-10 text-left">
        {!isForgotMode ? (
          <>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203] tracking-tight">
              Welcome back
            </h1>
            <p className="font-sans text-sm text-gray-500 mt-1">
              Sign in to your automation console
            </p>

            {errorMsg && (
              <div className="mt-4 p-3 bg-red-50 border border-red-150 text-red-605 rounded-xl text-xs font-sans text-red-600 font-bold">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-5">
              {/* Email field */}
              <div className="flex flex-col gap-1.5">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Business Email Address
                </label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  {...register("email")}
                  className={`w-full bg-[#F8F8FF] border px-4 py-3 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] transition-all duration-150 ${
                    errors.email ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.email && (
                  <span className="text-[11px] font-sans font-bold text-red-500 mt-0.5">
                    {errors.email.message}
                  </span>
                )}
              </div>

              {/* Password field */}
              <div className="flex flex-col gap-1.5 relative">
                <div className="flex items-center justify-between">
                  <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                    Console Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setIsForgotMode(true);
                      setErrorMsg(null);
                      setSuccessMsg(null);
                    }}
                    className="text-xs font-semibold text-[#D8524B] hover:text-[#c0433d] transition-colors focus:outline-none"
                  >
                    Forgot password?
                  </button>
                </div>
                
                <div className="relative w-full">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    {...register("password")}
                    className={`w-full bg-[#F8F8FF] border pl-4 pr-12 py-3 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] transition-all duration-150 ${
                      errors.password ? "border-red-400" : "border-gray-200"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
                {errors.password && (
                  <span className="text-[11px] font-sans font-bold text-red-500 mt-0.5">
                    {errors.password.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center bg-[#D8524B] text-white hover:bg-[#c0433d] font-body font-semibold text-sm h-[52px] rounded-full shadow-lg shadow-[#D8524B]/10 hover:shadow-xl hover:shadow-[#D8524B]/20 transition-all duration-200 mt-2 disabled:opacity-50"
              >
                {isSubmitting ? "Verifying..." : "Sign In"}
              </button>
            </form>

            {/* Divider */}
            <div className="relative flex py-5 items-center">
              <div className="flex-grow border-t border-gray-150"></div>
              <span className="flex-shrink mx-4 text-gray-400 text-xs uppercase font-body font-medium tracking-widest">or</span>
              <div className="flex-grow border-t border-gray-150"></div>
            </div>

            {/* Google Authentication Button */}
            <button
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 bg-white border border-gray-200 hover:bg-gray-50 text-[#010203] font-sans font-semibold text-sm h-[52px] rounded-full transition-colors duration-150"
            >
              <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

            {/* Footer Link */}
            <div className="mt-8 text-center text-xs font-sans">
              <span className="text-gray-400">New to Atom Automation?</span>{" "}
              <Link
                href="/signup"
                className="font-bold text-[#D8524B] hover:text-[#c0433d] hover:underline"
              >
                Create account &rarr;
              </Link>
            </div>
          </>
        ) : (
          <>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203] tracking-tight">
              Reset password
            </h1>
            <p className="font-sans text-sm text-gray-500 mt-1">
              Enter your email to receive a recovery link
            </p>

            {errorMsg && (
              <div className="mt-4 p-3 bg-red-50 border border-red-150 text-red-650 rounded-xl text-xs font-sans text-red-600 font-bold">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="mt-4 p-3 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-xl text-xs font-sans font-bold">
                {successMsg}
              </div>
            )}

            <form onSubmit={onForgotSubmit} className="mt-8 flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Business Email Address
                </label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] transition-all duration-150"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center bg-[#D8524B] text-white hover:bg-[#c0433d] font-body font-semibold text-sm h-[52px] rounded-full shadow-lg shadow-[#D8524B]/10 hover:shadow-xl hover:shadow-[#D8524B]/20 transition-all duration-200 mt-2 disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Reset Link"}
              </button>
            </form>

            <div className="mt-6 text-center text-xs font-sans">
              <button
                onClick={() => {
                  setIsForgotMode(false);
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className="font-bold text-[#D8524B] hover:text-[#c0433d] hover:underline focus:outline-none"
              >
                Back to Sign In
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
