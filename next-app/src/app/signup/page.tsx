"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Logo } from "@/components/shared/Logo";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

import { createClient } from "@/utils/supabase/client";

const signupSchema = z
  .object({
    businessName: z.string().min(2, "Business name must be at least 2 characters long"),
    email: z.string().email("Please enter a valid business email address"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
    confirmPassword: z.string().min(8, "Confirm password must be at least 8 characters long"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const { signup } = useApp();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passStrength, setPassStrength] = useState(0); // 0 to 4

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const passwordValue = watch("password", "");

  // Password strength calculation
  useEffect(() => {
    if (!passwordValue) {
      setPassStrength(0);
      return;
    }
    let strength = 0;
    if (passwordValue.length >= 8) strength += 1;
    if (/[0-9]/.test(passwordValue)) strength += 1;
    if (/[A-Z]/.test(passwordValue)) strength += 1;
    if (/[^a-zA-Z0-9]/.test(passwordValue)) strength += 1;
    setPassStrength(strength);
  }, [passwordValue]);

  const onSubmit = async (data: SignupFormValues) => {
    setIsSubmitting(true);
    try {
      await signup(data.businessName, data.email, data.password);
      router.push("/dashboard");
    } catch (e) {
      console.error("Signup form submission failed:", e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignup = async () => {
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
      alert("Google Sign-Up failed. Please try again.");
    }
  };

  const getStrengthLabel = () => {
    if (passStrength === 0) return "";
    if (passStrength === 1) return "Weak";
    if (passStrength === 2) return "Moderate";
    if (passStrength === 3) return "Strong";
    return "Excellent";
  };

  const getStrengthColorClass = (index: number) => {
    if (index >= passStrength) return "bg-gray-150";
    if (passStrength === 1) return "bg-[#D8524B]"; // Weak - Red
    if (passStrength === 2) return "bg-orange-400"; // Moderate - Orange
    if (passStrength === 3) return "bg-amber-400"; // Strong - Yellow/Amber
    return "bg-emerald-500"; // Excellent - Green
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F8FF] py-12 px-6 relative overflow-hidden select-none">
      {/* Decorative glows */}
      <div className="absolute top-[10%] right-[-10%] w-[40vw] h-[30vh] bg-[#FFFFA7]/20 rounded-full filter blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[-10%] w-[40vw] h-[30vh] bg-[#D8524B]/5 rounded-full filter blur-[100px] pointer-events-none z-0" />

      {/* Top logo */}
      <div className="mb-8 relative z-10">
        <Logo size="lg" href="/" />
      </div>

      {/* Main card */}
      <div className="w-full max-w-[440px] bg-white border border-gray-150 rounded-3xl p-8 sm:p-10 shadow-sm relative z-10 text-left">
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203] tracking-tight">
          Create your account
        </h1>
        <p className="font-sans text-sm text-gray-500 mt-1">
          Start automating in under 10 minutes
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-4">
          {/* Business Name */}
          <div className="flex flex-col gap-1.5">
            <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
              Business / Company Name
            </label>
            <input
              type="text"
              placeholder="e.g. Apex Dental"
              {...register("businessName")}
              className={`w-full bg-[#F8F8FF] border px-4 py-3 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] transition-all duration-150 ${
                errors.businessName ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.businessName && (
              <span className="text-[11px] font-sans font-bold text-red-500 mt-0.5">
                {errors.businessName.message}
              </span>
            )}
          </div>

          {/* Email */}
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

          {/* Password */}
          <div className="flex flex-col gap-1.5 relative">
            <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
              Create Password
            </label>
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
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-650 focus:outline-none"
              >
                {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
            
            {/* Strength indicator bar */}
            {passwordValue && (
              <div className="flex flex-col gap-1.5 mt-1">
                <div className="flex items-center justify-between text-[10px] font-body font-semibold tracking-wide text-gray-400 uppercase">
                  <span>Password Strength</span>
                  <span className="text-[#D8524B]">{getStrengthLabel()}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 h-1.5 w-full">
                  {[0, 1, 2, 3].map((index) => (
                    <div
                      key={index}
                      className={`h-full rounded-full transition-all duration-300 ${getStrengthColorClass(index)}`}
                    />
                  ))}
                </div>
              </div>
            )}
            
            {errors.password && (
              <span className="text-[11px] font-sans font-bold text-red-500 mt-0.5">
                {errors.password.message}
              </span>
            )}
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-1.5">
            <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              {...register("confirmPassword")}
              className={`w-full bg-[#F8F8FF] border px-4 py-3 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] transition-all duration-150 ${
                errors.confirmPassword ? "border-red-400" : "border-gray-200"
              }`}
            />
            {errors.confirmPassword && (
              <span className="text-[11px] font-sans font-bold text-red-500 mt-0.5">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center bg-[#D8524B] text-white hover:bg-[#c0433d] font-body font-semibold text-sm h-[52px] rounded-full shadow-lg shadow-[#D8524B]/10 hover:shadow-xl hover:shadow-[#D8524B]/20 transition-all duration-200 mt-3 disabled:opacity-50"
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex py-4 items-center">
          <div className="flex-grow border-t border-gray-150"></div>
          <span className="flex-shrink mx-4 text-gray-400 text-xs uppercase font-body font-medium tracking-widest">or</span>
          <div className="flex-grow border-t border-gray-150"></div>
        </div>

        {/* Google Authentication Button */}
        <button
          onClick={handleGoogleSignup}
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
          <span className="text-gray-400">Already have an account?</span>{" "}
          <Link
            href="/login"
            className="font-bold text-[#D8524B] hover:text-[#c0433d] hover:underline"
          >
            Sign in &rarr;
          </Link>
        </div>

        {/* TOS block */}
        <p className="text-[11px] font-sans text-gray-400 mt-6 text-center leading-relaxed">
          By creating an account, you agree to our <Link href="/terms" className="underline">Terms of Service</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.
        </p>

      </div>
    </div>
  );
}
