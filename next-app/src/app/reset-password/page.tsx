"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/shared/Logo";
import { Eye, EyeOff } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

const resetSchema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters long"),
  confirmPassword: z.string().min(8, "Confirm password must be at least 8 characters long"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type ResetFormValues = z.infer<typeof resetSchema>;

export default function ResetPasswordPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetFormValues>({
    resolver: zodResolver(resetSchema),
  });

  const onSubmit = async (data: ResetFormValues) => {
    setIsSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        password: data.password,
      });
      if (error) throw error;
      setSuccessMsg("Password updated successfully! Redirecting to login...");
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (e: any) {
      console.error(e);
      setErrorMsg(e.message || "Failed to update password. Link might be expired.");
    } finally {
      setIsSubmitting(false);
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
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203] tracking-tight">
          New Password
        </h1>
        <p className="font-sans text-sm text-gray-500 mt-1">
          Set your new console password
        </p>

        {errorMsg && (
          <div className="mt-4 p-3 bg-red-50 border border-red-150 text-red-650 rounded-xl text-xs font-sans text-red-650 font-bold">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="mt-4 p-3 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-xl text-xs font-sans font-bold">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-5">
          {/* Password field */}
          <div className="flex flex-col gap-1.5 relative">
            <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
              New Password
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

          {/* Confirm Password field */}
          <div className="flex flex-col gap-1.5 relative">
            <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
              Confirm New Password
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
            className="w-full flex items-center justify-center bg-[#D8524B] text-white hover:bg-[#c0433d] font-body font-semibold text-sm h-[52px] rounded-full shadow-lg shadow-[#D8524B]/10 hover:shadow-xl hover:shadow-[#D8524B]/20 transition-all duration-200 mt-2 disabled:opacity-50"
          >
            {isSubmitting ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
