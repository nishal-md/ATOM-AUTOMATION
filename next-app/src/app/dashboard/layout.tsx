"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { useRouter, usePathname } from "next/navigation";
import { Logo } from "@/components/shared/Logo";
import Link from "next/link";
import { LayoutDashboard, Radio, Key, ListFilter, ShieldCheck, Settings, HelpCircle, LogOut, Building, FileText, History, BookOpen } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  const tabs = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Workflows", href: "/dashboard/workflows", icon: Radio },
    { label: "Templates", href: "/dashboard/templates", icon: FileText },
    { label: "Integrations", href: "/dashboard/integrations", icon: Key },
    { label: "Executions", href: "/dashboard/executions", icon: History },
    { label: "Activity", href: "/dashboard/activity", icon: ListFilter },
    { label: "Organization", href: "/dashboard/organization", icon: Building },
    { label: "Settings", href: "/dashboard/settings", icon: Settings },
    { label: "Knowledge Base", href: "/knowledge-base", icon: BookOpen },
  ];

  const businessInitials = user?.businessName ? user.businessName.substring(0, 2).toUpperCase() : "BU";

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8FF] text-[#010203] font-sans">
      
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-gray-150 sticky top-0 z-30">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Logo size="sm" href="/dashboard" />

          {/* Right Profile Controls */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-[#F8F8FF] border border-gray-100 pl-3 pr-4 py-1.5 rounded-full shadow-sm">
              <div className="w-7 h-7 rounded-full bg-[#D8524B] text-white flex items-center justify-center font-heading font-black text-xs">
                {businessInitials}
              </div>
              <span className="font-sans font-bold text-xs text-gray-700 hidden sm:inline">
                {user?.businessName || "Business"}
              </span>
            </div>
            
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="p-2 rounded-full text-gray-400 hover:text-[#D8524B] hover:bg-[#D8524B]/5 transition-all focus:outline-none"
              title="Log Out"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Secondary Horizontal Sub-Tab Navigation */}
        <div className="bg-white border-t border-gray-100">
          <div className="container mx-auto px-6 overflow-x-auto">
            <nav className="flex items-center gap-6 md:gap-8 min-w-max h-12">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = pathname === tab.href;
                return (
                  <Link
                    key={tab.label}
                    href={tab.href}
                    className={`flex items-center gap-2 h-full border-b-2 font-heading font-bold text-xs uppercase tracking-wider transition-all duration-150 px-1 ${
                      isActive
                        ? "border-[#D8524B] text-[#D8524B]"
                        : "border-transparent text-gray-500 hover:text-[#010203]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 container mx-auto px-6 py-10 max-w-6xl relative z-10">
        {children}
      </main>

    </div>
  );
}
