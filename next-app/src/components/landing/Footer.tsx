"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "../shared/Logo";

export const Footer: React.FC = () => {
  const linkColumns = [
    {
      title: "Services",
      links: [
        { label: "WhatsApp Automation", href: "/services" },
        { label: "AI Agents", href: "/services" },
        { label: "Chatbots", href: "/services" },
        { label: "CRM Integrations", href: "/services" },
        { label: "API Services", href: "/services" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Security", href: "/security" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Data Deletion", href: "/data-deletion" },
        { label: "Cookie Policy", href: "/cookie-policy" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "FAQ", href: "/support" },
        { label: "Knowledge Base", href: "/support" },
        { label: "Contact Support", href: "/contact" },
      ],
    },
  ];

  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-16 select-none relative z-10 text-left">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 justify-between">
          
          {/* Left Block (30% width approximate) */}
          <div className="lg:w-[30%] flex flex-col gap-6 items-start">
            <Logo size="lg" />
            
            <p className="font-sans text-[15px] text-[#4A4A5A] leading-relaxed max-w-xs">
              WhatsApp Business API solutions, AI-powered customer support, sales automation, and business messaging infrastructure.
            </p>

            <div className="flex flex-col gap-2 font-sans text-xs text-[#4A4A5A] mt-2">
              <span className="flex items-center gap-2">
                📧 support@atomautomation.in
              </span>
              <span className="flex items-center gap-2">
                📞 +91 94920 19371
              </span>
              <span className="flex items-center gap-2">
                📍 Andhra Pradesh, India
              </span>
            </div>
            
            <div className="mt-4 border-t border-gray-100 pt-4 w-full">
              <span className="font-sans text-[13px] text-[#9A9A9A]">
                &copy; 2026 Atom Automation. All rights reserved.
              </span>
            </div>
          </div>

          {/* Right Block (70% width approximate: 4 link columns) */}
          <div className="lg:w-[65%] grid grid-cols-2 sm:grid-cols-4 gap-10">
            {linkColumns.map((col) => (
              <div key={col.title} className="flex flex-col">
                <span className="font-sans font-bold text-[11px] text-[#9A9A9A] uppercase tracking-wider mb-5">
                  {col.title}
                </span>
                
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="font-sans text-[15px] text-[#4A4A5A] hover:text-[#010203] transition-all duration-150 block w-fit"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
};
export default Footer;
