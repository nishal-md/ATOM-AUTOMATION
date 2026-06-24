"use client";

import React, { useState } from "react";
import { Search, BookOpen, Key, FileText, Radio, Shield, AlertTriangle, HelpCircle, ChevronRight } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import Link from "next/link";

interface Article {
  title: string;
  desc: string;
  category: string;
  icon: any;
}

export default function KnowledgeBasePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    { name: "All", label: "All Topics", icon: BookOpen },
    { name: "Getting Started", label: "Getting Started", icon: BookOpen },
    { name: "Connect WhatsApp", label: "Connect WhatsApp", icon: Key },
    { name: "Manage Templates", label: "Manage Templates", icon: FileText },
    { name: "Create Workflows", label: "Create Workflows", icon: Radio },
    { name: "Permissions", label: "Permissions", icon: Shield },
    { name: "Troubleshooting", label: "Troubleshooting", icon: AlertTriangle },
    { name: "FAQ", label: "FAQ", icon: HelpCircle },
  ];

  const articles: Article[] = [
    {
      title: "Setting Up Your Account",
      desc: "Learn how to configure your business profile, customize default settings, and verify your console email verification details.",
      category: "Getting Started",
      icon: BookOpen,
    },
    {
      title: "Connecting Your Meta WABA Account",
      desc: "A step-by-step walkthrough of generating a Meta Cloud API system access token and establishing a connection in the Integrations center.",
      category: "Connect WhatsApp",
      icon: Key,
    },
    {
      title: "How to Request Template Approvals",
      desc: "WhatsApp requires templates to be pre-screened. Learn about category mappings and formatting rules to avoid rejection.",
      category: "Manage Templates",
      icon: FileText,
    },
    {
      title: "Building Conditional Trigger Workflows",
      desc: "Configure automated notification timelines based on member actions, expiration timings, and custom wait durations.",
      category: "Create Workflows",
      icon: Radio,
    },
    {
      title: "Token Permissions & Scope Declarations",
      desc: "Understand what Meta permissions (whatsapp_business_messaging, etc.) are needed and why compliance guarantees are enforced.",
      category: "Permissions",
      icon: Shield,
    },
    {
      title: "Debugging Delivery Failures",
      desc: "If your messages show as failed in the execution history, check this guide to identify configuration or Meta API rate blocks.",
      category: "Troubleshooting",
      icon: AlertTriangle,
    },
    {
      title: "Can I use my personal WhatsApp number?",
      desc: "No. Meta requires a dedicated clean number that is not currently linked to a standard WhatsApp consumer app or personal account.",
      category: "FAQ",
      icon: HelpCircle,
    },
    {
      title: "How long does template approval take?",
      desc: "Usually approved within minutes, though Meta occasionally flags custom templates for manual review which can take up to 24 hours.",
      category: "FAQ",
      icon: HelpCircle,
    },
  ];

  // Filter articles
  const filteredArticles = articles.filter((art) => {
    const matchesSearch =
      art.title.toLowerCase().includes(search.toLowerCase()) ||
      art.desc.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#F8F8FF] text-[#010203] font-sans">
      
      {/* Top Header */}
      <header className="bg-white border-b border-gray-150 h-16 sticky top-0 z-30">
        <div className="container mx-auto px-6 h-full flex items-center justify-between">
          <Logo size="sm" href="/" />
          <Link
            href="/dashboard"
            className="text-xs font-heading font-bold text-[#D8524B] hover:text-[#c0433d] border border-[#D8524B]/30 hover:border-[#D8524B] px-4 py-2 rounded-full transition-colors"
          >
            Go to Console &rarr;
          </Link>
        </div>
      </header>

      {/* Hero Search Section */}
      <section className="bg-white border-b border-gray-150 py-16 px-6 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-[-20%] left-[20%] w-[35vw] h-[30vh] bg-[#FFFFA7]/20 rounded-full filter blur-[100px] pointer-events-none" />
        
        <div className="max-w-2xl mx-auto text-center relative z-10 flex flex-col gap-6">
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#010203] tracking-tight">
            Knowledge Base & Support Center
          </h1>
          <p className="font-sans text-sm text-gray-500 max-w-md mx-auto">
            Search step-by-step guides, Meta verification manuals, and troubleshooting FAQs.
          </p>

          <div className="relative max-w-xl mx-auto w-full mt-2">
            <input
              type="text"
              placeholder="Search guides, errors, or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#F8F8FF] border border-gray-250 pl-12 pr-4 py-3.5 rounded-2xl text-sm font-sans text-[#010203] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] shadow-sm transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>
      </section>

      {/* Main Layout Grid */}
      <main className="container mx-auto px-6 py-12 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar Navigation (3 cols) */}
          <aside className="lg:col-span-3 flex flex-col gap-2">
            <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-gray-400 mb-3 px-3">
              Categories
            </h3>
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-heading font-bold uppercase tracking-wider text-left transition-all ${
                    isSelected
                      ? "bg-white border border-gray-150 text-[#D8524B] shadow-sm"
                      : "text-gray-500 hover:text-[#010203] hover:bg-gray-100"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    {cat.label}
                  </span>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? "translate-x-0.5 text-[#D8524B]" : "text-gray-300"}`} />
                </button>
              );
            })}
          </aside>

          {/* Articles list (9 cols) */}
          <section className="lg:col-span-9 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-gray-150 pb-4">
              <h2 className="font-heading font-bold text-lg text-[#010203]">
                {selectedCategory === "All" ? "All Guides & Articles" : `${selectedCategory} Guides`}
              </h2>
              <span className="text-xs font-sans text-gray-400 font-medium">
                Showing {filteredArticles.length} results
              </span>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="bg-white border border-gray-150 rounded-3xl p-12 text-center shadow-sm">
                <span className="text-4xl block mb-3">🔍</span>
                <h3 className="font-heading font-bold text-lg text-[#010203]">No results matching your query</h3>
                <p className="font-sans text-sm text-gray-500 mt-1">
                  Try checking spelling, removing query parameters, or selecting a different category block.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredArticles.map((art) => {
                  const Icon = art.icon;
                  return (
                    <div key={art.title} className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between text-left">
                      <div>
                        <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center mb-4">
                          <Icon className="w-4.5 h-4.5 text-gray-550" />
                        </div>
                        <h4 className="font-heading font-extrabold text-sm text-[#010203] tracking-tight hover:text-[#D8524B] cursor-pointer transition-colors">
                          {art.title}
                        </h4>
                        <p className="font-sans text-xs text-gray-500 mt-2 leading-relaxed">
                          {art.desc}
                        </p>
                      </div>

                      <div className="border-t border-gray-100 pt-4 mt-5 flex items-center justify-between">
                        <span className="text-[9px] font-heading font-bold uppercase tracking-wider text-gray-400">
                          {art.category}
                        </span>
                        <span className="text-xs font-heading font-bold text-[#D8524B] hover:text-[#c0433d] flex items-center gap-1 cursor-pointer">
                          Read Guide <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-150 py-12 text-center text-xs text-gray-400 font-sans mt-20">
        <p>© 2026 Atom Automation. All rights reserved.</p>
        <p className="mt-1">Encrypted under Meta Tech Provider compliance parameters.</p>
      </footer>
    </div>
  );
}
