"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, Mail, Phone, BookOpen, Clock, HelpCircle, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function SupportPublicPage() {
  const faqs = [
    {
      q: "Is this safe to connect?",
      a: "Yes, completely. Atom Automation connects to your WhatsApp Business number via Meta's official authorization API. We do not see, request, or store your passwords. Your login credentials remain secure within Meta's servers.",
    },
    {
      q: "Will I lose ownership of my WhatsApp Business account?",
      a: "Absolutely not. You retain full ownership and control of your WhatsApp Business Account (WABA). Atom Automation acts only as a utility layer that triggers notifications according to your custom preferences.",
    },
    {
      q: "Can I disconnect Atom Automation later?",
      a: "Yes. You can revoke our synchronization token at any time. Simply click 'Disconnect' in your console settings, or go directly to your Meta Business Integrations dashboard and remove the permission credentials instantly.",
    },
    {
      q: "How long does setup take?",
      a: "Our onboarding is designed for non-technical small business owners. Setup takes under 3 minutes. No developer APIs, code blocks, or servers to configure.",
    },
    {
      q: "What permissions are required?",
      a: "We request access to send and receive approved templates, read business profile details, and access template structures. We never request or monitor personal contact lists, payment files, or personal chat histories.",
    },
    {
      q: "Can I talk to support if I get stuck?",
      a: "Yes, we are here to help. You can submit support tickets directly inside the dashboard or contact our team via email support@atomautomation.in.",
    },
    {
      q: "How do I get support if something breaks?",
      a: "Email support@atomautomation.in or call +91 94920 19371 — we typically respond within 24 hours.",
    },
    {
      q: "How do I request data deletion?",
      a: "See our Data Deletion Instructions page, or email support@atomautomation.in directly.",
    },
  ];

  const kbTopics = [
    { title: "Getting Started", desc: "Learn how to sync WABA and send your first test alert." },
    { title: "Managing Automations", desc: "How to toggle and configure renewal and booking alerts." },
    { title: "Troubleshooting Connections", desc: "Resolving sync delays and token authorization faults." },
    { title: "Billing & Account", desc: "Updating business details, profile tabs, and credentials." },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F8F8FF] text-[#010203]">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 select-none text-left">
        <div className="container mx-auto px-6 max-w-4xl">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 border-b border-gray-150 pb-8"
          >
            <span className="font-body font-medium text-xs uppercase tracking-wider text-[#D8524B] bg-[#D8524B]/5 px-3.5 py-1.5 rounded-full">
              Support Center
            </span>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#010203] mt-5 tracking-tight">
              We&apos;re here to help
            </h1>
            <p className="font-sans text-sm sm:text-base text-gray-500 mt-2">
              Browse help topics, review permissions FAQs, or contact support directly.
            </p>
          </motion.div>

          {/* Section 1: FAQ Accordions (Extended) */}
          <section id="faq" className="mb-16">
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[#010203] mb-6 flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-[#D8524B]" />
              Frequently Asked Questions
            </h2>

            <div className="bg-white border border-gray-150 rounded-[24px] p-6 sm:p-10 shadow-sm relative z-10">
              <Accordion.Root type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <Accordion.Item
                    key={index}
                    value={`item-${index}`}
                    className="border-b border-gray-100 py-4 last:border-b-0"
                  >
                    <Accordion.Header className="flex">
                      <Accordion.Trigger className="flex flex-1 items-center justify-between font-body font-semibold text-[#010203] text-left text-base sm:text-lg py-2.5 cursor-pointer group transition-colors hover:text-[#D8524B] focus:outline-none">
                        <span>{faq.q}</span>
                        <ChevronDown className="w-4 h-4 text-gray-400 transition-transform duration-350 ease-out group-data-[state=open]:rotate-180 group-data-[state=open]:text-[#D8524B]" />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    
                    <Accordion.Content className="overflow-hidden data-[state=closed]:animate-slide-up data-[state=open]:animate-slide-down">
                      <div className="font-sans text-gray-650 text-sm sm:text-[15px] leading-relaxed pt-2 pb-4 pr-6">
                        {faq.a}
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            </div>
          </section>

          {/* Section 2: Knowledge Base Cards */}
          <section className="mb-16">
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[#010203] mb-6 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-[#D8524B]" />
              Knowledge Base Topics
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {kbTopics.map((topic) => (
                <div
                  key={topic.title}
                  className="bg-white border border-gray-150 rounded-2xl p-6 text-left shadow-sm flex flex-col justify-between min-h-[140px] hover:scale-[1.01] transition-transform duration-200"
                >
                  <div>
                    <h3 className="font-heading font-bold text-base text-[#010203]">
                      {topic.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed">
                      {topic.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
                    <span className="text-[10px] font-body font-semibold text-[#D8524B] uppercase tracking-wider">
                      Read Docs &rarr;
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Contact Support details Card */}
          <section className="max-w-xl mx-auto">
            <div className="bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 shadow-sm text-left">
              <h3 className="font-heading font-bold text-base text-[#010203] border-b border-gray-100 pb-3 mb-5">
                Contact Customer Support
              </h3>

              <div className="flex flex-col gap-5 font-sans text-sm text-gray-650">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D8524B] shrink-0" />
                  <div>
                    <span className="text-gray-400 text-xs font-semibold block uppercase">Support Email</span>
                    <span className="font-semibold text-gray-800 select-all">support@atomautomation.in</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#D8524B] shrink-0" />
                  <div>
                    <span className="text-gray-400 text-xs font-semibold block uppercase">Direct Hotline</span>
                    <span className="font-semibold text-gray-800 select-all">+91 94920 19371</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400 shrink-0" />
                  <div>
                    <span className="text-gray-400 text-xs font-semibold block uppercase">Operational Hours</span>
                    <span>Mon–Sat, 9:00 AM – 7:00 PM IST</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-[#D8524B] text-white hover:bg-[#c0433d] font-body font-semibold text-xs px-6 py-3 rounded-xl shadow-md transition-colors"
                >
                  Submit Support Ticket
                </Link>
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
