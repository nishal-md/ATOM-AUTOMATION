"use client";

import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export const Pricing: React.FC = () => {
  const solutions = [
    {
      name: "Starter Kit",
      tagline: "For small businesses setting up their first basic reminder alerts.",
      value: "Self-Serve",
      ctaText: "Get Started Free",
      ctaHref: "/signup",
      isPopular: false,
      features: [
        "1 WhatsApp Business sync",
        "Up to 100 reminders/month",
        "Access to Appointment alerts",
        "Direct template reviews",
      ],
    },
    {
      name: "Growth System",
      tagline: "For active clinics and salons requiring regular booking alerts.",
      value: "Professional",
      ctaText: "Connect Account",
      ctaHref: "/signup",
      isPopular: true,
      features: [
        "All 6 automation services",
        "Up to 1,000 notifications/month",
        "Custom workflow delay timers",
        "Priority template approval",
      ],
    },
    {
      name: "Custom Enterprise",
      tagline: "For multi-location franchises needing high-volume message delivery.",
      value: "Tailored",
      ctaText: "Book A Demo",
      ctaHref: "/login",
      isPopular: false,
      features: [
        "Unlimited WhatsApp messages",
        "Multi-number connection sync",
        "Dedicated account manager",
        "Advanced activity audit logs",
      ],
    },
  ];

  return (
    <section id="solutions" className="py-24 bg-[#F8F8FF] overflow-visible">
      <div className="container mx-auto px-6">
        
        {/* White Outer Container (Matches Replit Screenshot 6 layout exactly) */}
        <div className="max-w-6xl mx-auto bg-white border border-gray-100 rounded-[32px] p-8 sm:p-12 shadow-sm select-none">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-gray-100 pb-10 mb-10 text-left">
            <div>
              <span className="font-body font-medium text-xs uppercase tracking-wider text-[#D8524B] bg-[#D8524B]/5 px-3.5 py-1.5 rounded-full block w-fit mb-3">
                Solutions Scale
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#010203] leading-tight">
                Automation Solutions Built For You
              </h2>
            </div>
            
            {/* Solutions Switcher Indicator (Stylized placeholder to match Replit's toggle) */}
            <div className="bg-[#EDEDE8] p-1 rounded-full flex items-center gap-1">
              <span className="bg-white text-gray-700 font-body font-semibold text-xs px-4 py-2 rounded-full shadow-sm">
                Standard Integration
              </span>
              <span className="text-gray-500 font-body font-semibold text-xs px-4 py-2 rounded-full flex items-center gap-1">
                Custom Workflows
                <span className="bg-[#D8524B]/10 text-[#D8524B] text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase">
                  Managed
                </span>
              </span>
            </div>
          </div>

          {/* 3 cards inside */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solutions.map((plan) => (
              <div
                key={plan.name}
                className="relative bg-[#F5F1EC] rounded-[24px] p-8 flex flex-col justify-between text-left min-h-[460px] border border-[#EBE6DF] transition-transform duration-300 hover:scale-[1.01]"
              >
                {/* Popular Badge */}
                {plan.isPopular && (
                  <div className="absolute top-4 right-4 bg-[#D8524B] text-white font-body font-semibold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Sparkles className="w-3.5 h-3.5" />
                    Most Popular
                  </div>
                )}

                <div>
                  {/* Plan Name */}
                  <span className="font-heading font-extrabold text-lg text-[#D8524B]">
                    {plan.name}
                  </span>
                  
                  {/* Tagline */}
                  <p className="font-sans text-xs text-gray-500 mt-2 leading-relaxed">
                    {plan.tagline}
                  </p>

                  <hr className="border-[#EBE6DF] my-5" />

                  {/* Value/Scale Level */}
                  <div className="mb-6">
                    <span className="font-heading font-black text-3xl text-[#010203]">
                      {plan.value}
                    </span>
                  </div>

                  {/* Bullet features list */}
                  <ul className="flex flex-col gap-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm font-sans text-gray-700">
                        {/* Red Dot Bullet (matches Screenshot 6 orange dots) */}
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D8524B] shrink-0 mt-2" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Black CTA Pill Button */}
                <div className="mt-8">
                  <Link
                    href={plan.ctaHref}
                    className="w-full flex items-center justify-center bg-[#010203] text-white hover:bg-gray-800 text-sm font-body font-semibold py-3.5 px-6 rounded-full shadow-md transition-colors duration-150"
                  >
                    {plan.ctaText}
                  </Link>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
