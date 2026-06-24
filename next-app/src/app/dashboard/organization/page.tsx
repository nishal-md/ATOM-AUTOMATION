"use client";

import React, { useState, useEffect } from "react";
import { useUser, useUpdateUser } from "@/lib/hooks/useUser";
import { useWhatsApp } from "@/lib/hooks/useWhatsApp";
import { Building, Mail, Phone, ShieldCheck, Sparkles, CheckCircle } from "lucide-react";

export default function OrganizationPage() {
  const { data: gymProfile, isLoading: isUserLoading } = useUser();
  const { data: whatsappProfile } = useWhatsApp();
  const updateUserMutation = useUpdateUser();

  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState("Fitness & Wellness");
  const [businessEmail, setBusinessEmail] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (gymProfile) {
      setBusinessName(gymProfile.gym_name || "");
      setOwnerName(gymProfile.owner_name || "");
      setPhone(gymProfile.phone || "");
    }
  }, [gymProfile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    try {
      await updateUserMutation.mutateAsync({
        gym_name: businessName,
        owner_name: ownerName,
        phone: phone,
      });
      setMessage({ type: "success", text: "Organization metadata saved successfully!" });
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "Failed to save organization changes." });
    }
  };

  if (isUserLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <div className="w-8 h-8 rounded-full border-4 border-[#D8524B] border-t-transparent animate-spin" />
        <span className="text-sm font-semibold text-gray-500">Loading organization profile...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 text-left animate-fade-in select-none">
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203]">
          Organization Profile
        </h1>
        <p className="font-sans text-sm text-gray-500 mt-1">
          Manage your business identity, contact details, and automation status metadata.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Settings Form (8 cols) */}
        <form onSubmit={handleSubmit} className="lg:col-span-8 bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <h2 className="font-heading font-bold text-lg text-[#010203] border-b border-gray-100 pb-4 mb-2">
            Company Metadata Settings
          </h2>

          {message && (
            <div className={`p-4 rounded-xl border text-sm font-sans flex items-center gap-2 ${
              message.type === "success" 
                ? "bg-emerald-50 border-emerald-100 text-emerald-800" 
                : "bg-red-50 border-red-100 text-red-800"
            }`}>
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>{message.text}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Business Name */}
            <div className="flex flex-col gap-1.5">
              <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                Business Name
              </label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] transition-all"
              />
            </div>

            {/* Owner Name */}
            <div className="flex flex-col gap-1.5">
              <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                Owner Name
              </label>
              <input
                type="text"
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Industry */}
            <div className="flex flex-col gap-1.5">
              <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                Industry
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] transition-all"
              >
                <option value="Fitness & Wellness">Fitness & Wellness</option>
                <option value="Healthcare & Medical">Healthcare & Medical</option>
                <option value="Retail & E-commerce">Retail & E-commerce</option>
                <option value="Education & Tutoring">Education & Tutoring</option>
                <option value="Professional Services">Professional Services</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-1.5">
              <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] transition-all"
              />
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <button
              type="submit"
              disabled={updateUserMutation.isPending}
              className="px-8 py-3.5 bg-[#D8524B] text-white hover:bg-[#c0433d] font-heading font-bold text-xs uppercase tracking-wider rounded-full shadow-md shadow-[#D8524B]/10 hover:shadow-lg transition-all disabled:opacity-50"
            >
              {updateUserMutation.isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>

        {/* Integration Status Panel (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-sm text-left">
            <h2 className="font-heading font-bold text-lg text-[#010203] border-b border-gray-100 pb-4 mb-5">
              Organization Status
            </h2>

            <ul className="flex flex-col gap-4">
              <li className="flex items-center justify-between text-sm font-sans text-gray-700">
                <span>Account Status</span>
                <span className="font-semibold text-emerald-600 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Active
                </span>
              </li>
              <li className="flex items-center justify-between text-sm font-sans text-gray-700">
                <span>WhatsApp Account</span>
                <span className={`font-semibold ${whatsappProfile?.status === "CONNECTED" ? "text-emerald-600" : "text-amber-500"}`}>
                  {whatsappProfile?.status === "CONNECTED" ? "Connected" : "Disconnected"}
                </span>
              </li>
              <li className="flex items-center justify-between text-sm font-sans text-gray-700">
                <span>Connected Number</span>
                <span className="font-mono text-xs text-gray-500">
                  {whatsappProfile?.phone_number || "—"}
                </span>
              </li>
              <li className="flex items-center justify-between text-sm font-sans text-gray-700">
                <span>Connection Date</span>
                <span className="text-xs text-gray-500">
                  {whatsappProfile?.connected_at ? new Date(whatsappProfile.connected_at).toLocaleDateString() : "—"}
                </span>
              </li>
            </ul>
          </div>

          {/* Compliance Info box */}
          <div className="bg-[#FFFFA7] text-[#010203] border border-[#FFFFA7] rounded-3xl p-6 text-left flex items-start gap-4">
            <Building className="w-6 h-6 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-heading font-extrabold text-sm tracking-tight text-[#010203]">
                Identity Verification
              </h3>
              <p className="font-sans text-[11px] text-[#4A4A5A] mt-1 leading-relaxed">
                Changes to these organization details propagate automatically to audit events and outgoing template headers to maintain strict regulatory compliance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
