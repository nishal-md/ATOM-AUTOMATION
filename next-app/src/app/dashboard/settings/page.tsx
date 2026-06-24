"use client";

import React, { useState, useEffect } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { useUser, useUpdateUser } from "@/lib/hooks/useUser";
import { useRouter } from "next/navigation";
import { User, Building, Bell, Key, ShieldAlert, Settings, Trash2, Info, CheckCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function SettingsPage() {
  const { data: gymProfile, isLoading: isUserLoading } = useUser();
  const updateUserMutation = useUpdateUser();
  const router = useRouter();
  const { logout, updateProfile } = useApp();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Form states
  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState("Fitness & Wellness");
  const [email, setEmail] = useState("");
  const [notifyFail, setNotifyFail] = useState(true);
  const [notifySync, setNotifySync] = useState(false);
  const [auditPref, setAuditPref] = useState("all");
  const [saveMessage, setSaveMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (gymProfile) {
      setBusinessName(gymProfile.gym_name || "");
      setOwnerName(gymProfile.owner_name || "");
      setPhone(gymProfile.phone || "");
    }
  }, [gymProfile]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveMessage(null);
    try {
      await updateUserMutation.mutateAsync({
        gym_name: businessName,
        owner_name: ownerName,
        phone: phone,
      });
      updateProfile({ businessName: businessName });
      setSaveMessage({ type: "success", text: "Settings saved successfully!" });
    } catch (err: any) {
      setSaveMessage({ type: "error", text: err.message || "Failed to save settings." });
    }
  };

  const handleDeleteAccount = async () => {
    if (confirmText !== "DELETE") return;
    setIsDeleting(true);
    setDeleteError("");
    try {
      const res = await fetch("/api/user/delete", { method: "DELETE" });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to delete account");
      }
      await logout();
      router.push("/");
    } catch (err: any) {
      setDeleteError(err.message || "An error occurred.");
      setIsDeleting(false);
    }
  };

  if (isUserLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <div className="w-8 h-8 rounded-full border-4 border-[#D8524B] border-t-transparent animate-spin" />
        <span className="text-sm font-semibold text-gray-500">Loading settings...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 text-left animate-fade-in">
      
      {/* Page Header */}
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203]">
          Console Settings
        </h1>
        <p className="font-sans text-sm text-gray-500 mt-1">
          Configure profile fields, notification triggers, security keys, and system preferences.
        </p>
      </div>

      {saveMessage && (
        <div className={`p-4 rounded-xl border text-sm font-sans flex items-center gap-2 max-w-2xl ${
          saveMessage.type === "success" 
            ? "bg-emerald-50 border-emerald-100 text-emerald-800" 
            : "bg-red-50 border-red-100 text-red-800"
        }`}>
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{saveMessage.text}</span>
        </div>
      )}

      {/* Radix Tabs */}
      <Tabs.Root defaultValue="profile" className="w-full">
        {/* Tab triggers */}
        <Tabs.List className="flex border-b border-gray-150 gap-6 mb-8 overflow-x-auto min-w-max">
          <Tabs.Trigger
            value="profile"
            className="flex items-center gap-2 pb-3.5 border-b-2 border-transparent font-heading font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-[#010203] data-[state=active]:border-[#D8524B] data-[state=active]:text-[#D8524B] focus:outline-none cursor-pointer"
          >
            <User className="w-3.5 h-3.5" />
            Business Profile
          </Tabs.Trigger>

          <Tabs.Trigger
            value="organization"
            className="flex items-center gap-2 pb-3.5 border-b-2 border-transparent font-heading font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-[#010203] data-[state=active]:border-[#D8524B] data-[state=active]:text-[#D8524B] focus:outline-none cursor-pointer"
          >
            <Building className="w-3.5 h-3.5" />
            Organization
          </Tabs.Trigger>
          
          <Tabs.Trigger
            value="notifications"
            className="flex items-center gap-2 pb-3.5 border-b-2 border-transparent font-heading font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-[#010203] data-[state=active]:border-[#D8524B] data-[state=active]:text-[#D8524B] focus:outline-none cursor-pointer"
          >
            <Bell className="w-3.5 h-3.5" />
            Notifications
          </Tabs.Trigger>

          <Tabs.Trigger
            value="security"
            className="flex items-center gap-2 pb-3.5 border-b-2 border-transparent font-heading font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-[#010203] data-[state=active]:border-[#D8524B] data-[state=active]:text-[#D8524B] focus:outline-none cursor-pointer"
          >
            <Key className="w-3.5 h-3.5" />
            Security & Keys
          </Tabs.Trigger>

          <Tabs.Trigger
            value="audit"
            className="flex items-center gap-2 pb-3.5 border-b-2 border-transparent font-heading font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-[#010203] data-[state=active]:border-[#D8524B] data-[state=active]:text-[#D8524B] focus:outline-none cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Audit Preferences
          </Tabs.Trigger>

          <Tabs.Trigger
            value="account"
            className="flex items-center gap-2 pb-3.5 border-b-2 border-transparent font-heading font-bold text-xs uppercase tracking-wider text-gray-500 hover:text-[#010203] data-[state=active]:border-[#D8524B] data-[state=active]:text-[#D8524B] focus:outline-none cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Account Management
          </Tabs.Trigger>
        </Tabs.List>

        {/* Tab 1: Profile */}
        <Tabs.Content value="profile" className="focus:outline-none">
          <div className="bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 shadow-sm max-w-2xl text-left">
            <h2 className="font-heading font-bold text-base text-[#010203] border-b border-gray-100 pb-4 mb-6">
              Company Information
            </h2>

            <form onSubmit={handleSaveSettings} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Business Name
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Owner Name
                </label>
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B]"
                />
              </div>

              <button
                type="submit"
                disabled={updateUserMutation.isPending}
                className="self-start flex items-center justify-center bg-[#D8524B] text-white hover:bg-[#c0433d] font-heading font-bold text-xs h-[42px] px-6 rounded-xl shadow-md transition-colors"
              >
                {updateUserMutation.isPending ? "Saving..." : "Save Profile Details"}
              </button>
            </form>
          </div>
        </Tabs.Content>

        {/* Tab 2: Organization */}
        <Tabs.Content value="organization" className="focus:outline-none">
          <div className="bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 shadow-sm max-w-2xl text-left">
            <h2 className="font-heading font-bold text-base text-[#010203] border-b border-gray-100 pb-4 mb-6">
              Organization Metadata
            </h2>

            <form onSubmit={handleSaveSettings} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Industry Vertical
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-3 py-3 rounded-xl text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30"
                >
                  <option value="Fitness & Wellness">Fitness & Wellness</option>
                  <option value="Healthcare & Medical">Healthcare & Medical</option>
                  <option value="Retail & E-commerce">Retail & E-commerce</option>
                  <option value="Education & Tutoring">Education & Tutoring</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Business Phone Number
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B]"
                />
              </div>

              <button
                type="submit"
                disabled={updateUserMutation.isPending}
                className="self-start flex items-center justify-center bg-[#D8524B] text-white hover:bg-[#c0433d] font-heading font-bold text-xs h-[42px] px-6 rounded-xl shadow-md transition-colors"
              >
                {updateUserMutation.isPending ? "Saving..." : "Save Organization details"}
              </button>
            </form>
          </div>
        </Tabs.Content>

        {/* Tab 3: Notifications */}
        <Tabs.Content value="notifications" className="focus:outline-none">
          <div className="bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 shadow-sm max-w-2xl text-left">
            <h2 className="font-heading font-bold text-base text-[#010203] border-b border-gray-100 pb-4 mb-6">
              Email Notifications Settings
            </h2>

            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between gap-4 text-sm font-sans">
                <div>
                  <span className="font-bold text-[#010203] block">Notification Dispatch Failure</span>
                  <span className="text-xs text-gray-500 mt-0.5">Receive alert email if WhatsApp message template fails.</span>
                </div>
                <input
                  type="checkbox"
                  checked={notifyFail}
                  onChange={() => setNotifyFail(!notifyFail)}
                  className="w-4.5 h-4.5 accent-[#D8524B]"
                />
              </div>

              <div className="flex items-center justify-between gap-4 text-sm font-sans">
                <div>
                  <span className="font-bold text-[#010203] block">Template Synchronization Alerts</span>
                  <span className="text-xs text-gray-500 mt-0.5">Receive notifications when template lists are updated from WABA.</span>
                </div>
                <input
                  type="checkbox"
                  checked={notifySync}
                  onChange={() => setNotifySync(!notifySync)}
                  className="w-4.5 h-4.5 accent-[#D8524B]"
                />
              </div>
            </div>
          </div>
        </Tabs.Content>

        {/* Tab 4: Security */}
        <Tabs.Content value="security" className="focus:outline-none">
          <div className="bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 shadow-sm max-w-2xl text-left">
            <h2 className="font-heading font-bold text-base text-[#010203] border-b border-gray-100 pb-4 mb-6">
              Isolated API Tokens
            </h2>

            <div className="bg-[#FFFFA7]/30 border border-[#FFFFA7] rounded-xl p-5 flex gap-3 text-xs font-sans text-gray-650 leading-relaxed">
              <Info className="w-5.5 h-5.5 text-[#D8524B] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block text-[#010203] mb-0.5">Isolated Security Sandbox</span>
                Atom Automation token hooks are handled via Meta SSO. No password hashes are stored locally in our settings arrays. Change login credentials inside the Google/Facebook settings pages.
              </div>
            </div>
          </div>
        </Tabs.Content>

        {/* Tab 5: Audit Preferences */}
        <Tabs.Content value="audit" className="focus:outline-none">
          <div className="bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 shadow-sm max-w-2xl text-left">
            <h2 className="font-heading font-bold text-base text-[#010203] border-b border-gray-100 pb-4 mb-6">
              Audit Preferences
            </h2>

            <div className="flex flex-col gap-5 text-sm font-sans">
              <div className="flex flex-col gap-1.5">
                <span className="font-bold text-[#010203]">Audit Level</span>
                <select
                  value={auditPref}
                  onChange={(e) => setAuditPref(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-3 py-2.5 rounded-xl text-xs font-sans text-gray-700"
                >
                  <option value="all">Log everything (Mutations, auth events, system alerts)</option>
                  <option value="mutations">Log mutations only (Creation, edits, deletes)</option>
                  <option value="security">Log security & auth events only</option>
                </select>
              </div>
              <p className="text-xs text-gray-400">
                Every mutation event generates an audit record by default in compliance with Meta Tech Provider guidelines.
              </p>
            </div>
          </div>
        </Tabs.Content>

        {/* Tab 6: Account Management */}
      <Tabs.Content value="account" className="focus:outline-none">
        <div className="border border-red-200 bg-red-50/10 rounded-2xl p-6 sm:p-8 max-w-2xl text-left">
          <h2 className="font-heading font-bold text-base text-red-650 border-b border-red-100 pb-4 mb-4">
            Delete Console Profile
          </h2>
          
          <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed">
            Deleting this account terminates the Meta integration. All template sync lines, message logs, and automation statuses will be permanently deleted. This action is irreversible.
          </p>

          <button
            onClick={() => setIsDeleteModalOpen(true)}
            className="mt-6 flex items-center justify-center gap-1.5 bg-[#D8524B] text-white hover:bg-[#c0433d] font-heading font-bold text-xs h-[42px] px-6 rounded-xl shadow-md transition-colors"
          >
            Delete Account Permanently
          </button>
        </div>
      </Tabs.Content>
    </Tabs.Root>

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010203]/40 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-[400px] bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-2xl text-left animate-slide-up">
            <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-650 mb-5">
              <ShieldAlert className="w-6 h-6 text-red-600" />
            </div>

            <h3 className="font-heading font-extrabold text-xl text-[#010203]">
              Delete Profile and Account?
            </h3>
            <p className="font-sans text-xs sm:text-sm text-gray-500 mt-2.5 leading-relaxed">
              This action is permanent. All synced templates and automation history will be lost. To confirm, please type <span className="font-bold text-red-650">DELETE</span> below.
            </p>

            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="Type DELETE to confirm"
              className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl mt-4 text-xs font-sans text-gray-700 focus:outline-none focus:ring-1 focus:ring-red-500"
            />

            {deleteError && (
              <p className="text-xs text-red-600 font-sans mt-2">{deleteError}</p>
            )}

            <div className="flex items-center gap-3 mt-6">
              <button
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setConfirmText("");
                  setDeleteError("");
                }}
                disabled={isDeleting}
                className="w-1/2 bg-white border border-gray-250 text-gray-700 font-heading font-bold text-xs h-11 rounded-xl hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>
              
              <button
                onClick={handleDeleteAccount}
                disabled={confirmText !== "DELETE" || isDeleting}
                className="w-1/2 bg-[#D8524B] hover:bg-[#c0433d] text-white font-heading font-bold text-xs h-11 rounded-xl shadow-md disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isDeleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
