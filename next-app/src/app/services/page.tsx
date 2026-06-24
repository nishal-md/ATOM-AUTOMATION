"use client";

import React from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, MessageCircle, ShieldCheck } from "lucide-react";
import { WhatsAppMessageBubble } from "@/components/shared/WhatsAppMessageBubble";

export default function ServicesPage() {
  const expandedServices = [
    {
      id: "whatsapp-automation",
      name: "WhatsApp Automation",
      subtitle: "Connect once. Automate customer alerts.",
      desc: "Link your business phone number to Meta's API and deploy automated communication streams. Stop calling and texting customers individually.",
      bgColor: "bg-[#F5D5C8]",
      tagColor: "text-[#D8524B]",
      textColor: "text-[#6A5A55]",
      bullets: [
        "Membership Renewal Alerts — notify members 7 days prior to expiry.",
        "Appointment Reminders — dispatch confirmation updates automatically.",
        "Booking Confirmations — send seat confirmations and ticket codes.",
        "Follow-up Inquiries — request feedback post-appointment automatically.",
      ],
      illustration: (
        <div className="flex flex-col gap-3.5 max-w-[280px]">
          <div className="flex items-start gap-2 border-l-2 border-[#D8524B]/35 pl-3 relative">
            <span className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-[#D8524B]" />
            <div>
              <span className="text-[10px] font-body font-semibold uppercase text-[#D8524B] tracking-wider block">7 days before</span>
              <p className="text-xs text-gray-700 leading-normal mt-0.5">"Hi John! Your gym membership expires soon..."</p>
            </div>
          </div>
          <div className="flex items-start gap-2 border-l-2 border-[#D8524B]/35 pl-3 relative">
            <span className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-[#D8524B]" />
            <div>
              <span className="text-[10px] font-body font-semibold uppercase text-[#D8524B] tracking-wider block">3 days before</span>
              <p className="text-xs text-gray-700 leading-normal mt-0.5">"Friendly reminder: renewal invoice will process..."</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "ai-agents",
      name: "AI Agents",
      subtitle: "24/7 autonomous support and bookings.",
      desc: "AI-powered agents that answer customer questions, handle bookings, and resolve common queries without human intervention, 24/7.",
      bgColor: "bg-[#EDEDE8]",
      tagColor: "text-gray-500",
      textColor: "text-gray-650",
      bullets: [
        "Autonomous Appointment bookings and checks.",
        "Intelligent contextual understanding of queries.",
        "Direct handoff to support staff when required.",
        "Context retention across customer conversations.",
      ],
      illustration: (
        <WhatsAppMessageBubble
          businessName="AI Agent"
          message="Hi Sarah! Your appointment at Glow Salon is tomorrow at 2:00 PM. Reply YES to confirm, or CANCEL to reschedule."
          time="Just now"
        />
      ),
    },
    {
      id: "chatbots",
      name: "Chatbots",
      subtitle: "Predictable, fast customer response loops.",
      desc: "Structured, rule-based conversation flows for FAQs, order tracking, and support — fast, predictable, and always on.",
      bgColor: "bg-[#F5D5C8]",
      tagColor: "text-[#D8524B]",
      textColor: "text-[#6A5A55]",
      bullets: [
        "Configure custom FAQ trees for immediate replies.",
        "Dispatch real-time delivery status updates and receipts.",
        "Collect customer information before handoff.",
        "Support multi-language replies seamlessly.",
      ],
      illustration: (
        <WhatsAppMessageBubble
          businessName="Grill Chatbot"
          message="✅ Table reserved! Your table for 4 is confirmed for 7:30 PM. View location instructions here: maps.atom.in"
          time="10:24 AM"
        />
      ),
    },
    {
      id: "crm-integrations",
      name: "CRM Integrations",
      subtitle: "Sync customer communication with your sales desk.",
      desc: "Connect WhatsApp conversations directly to the CRM and tools your business already uses. Keep data sync lines active.",
      bgColor: "bg-[#EDEDE8]",
      tagColor: "text-gray-500",
      textColor: "text-gray-650",
      bullets: [
        "Sync contacts and log updates to HubSpot & Salesforce.",
        "Trigger automatic notifications based on pipeline stages.",
        "Maintain unified customer chat history profiles.",
        "Eliminate duplicate manual record bookkeeping.",
      ],
      illustration: (
        <div className="grid grid-cols-2 gap-2 text-left">
          {["HubSpot Sync", "Salesforce Link", "Zapier Triggers", "Data Logs"].map((t) => (
            <div key={t} className="bg-white p-3 rounded-xl border border-gray-200/50 flex items-center gap-2 shadow-sm text-xs font-body font-medium text-gray-700">
              <span className="text-emerald-500">✓</span>
              {t}
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "api-services",
      name: "API Services",
      subtitle: "Direct access for customized developer integrations.",
      desc: "Direct WhatsApp Business API access for custom integrations and developer-built workflows. Build on our stable infrastructure.",
      bgColor: "bg-white",
      tagColor: "text-[#D8524B]",
      textColor: "text-gray-500",
      bullets: [
        "High-performance REST API token hooks.",
        "Flexible JSON layouts for custom message payloads.",
        "Real-time webhook notifications for sent/read status.",
        "Robust isolated staging sandbox for local tests.",
      ],
      illustration: (
        <div className="bg-[#F8F8FF] border border-gray-150 p-4 rounded-xl font-mono text-[10px] text-gray-600 w-full text-left">
          <span className="text-purple-600">POST</span> /api/v1/send <br />
          {`{`} <br />
          &nbsp;&nbsp;&quot;to&quot;: &quot;+919876543210&quot;, <br />
          &nbsp;&nbsp;&quot;template&quot;: &quot;booking_confirm&quot; <br />
          {`}`}
        </div>
      ),
    },
    {
      id: "communication-workflows",
      name: "Communication Workflows",
      subtitle: "End-to-end campaign automation, zero code.",
      desc: "End-to-end automated flows — trigger, message, wait, follow-up — built without writing a single line of code.",
      bgColor: "bg-[#F5D5C8]",
      tagColor: "text-[#D8524B]",
      textColor: "text-[#6A5A55]",
      bullets: [
        "Design visual marketing drip campaigns easily.",
        "Set automatic delay timers between messages.",
        "Configure trigger events based on customer status.",
        "Monitor bounce rates and analytics logs.",
      ],
      illustration: (
        <div className="flex items-center justify-between gap-1 bg-white/40 p-3.5 rounded-xl border border-white/20 text-[9px] font-body font-medium text-gray-700 w-full">
          <span className="bg-white px-1.5 py-0.5 rounded">Trigger</span>
          <ChevronRight className="w-3 h-3 text-[#D8524B]" />
          <span className="bg-[#D8524B] text-white px-1.5 py-0.5 rounded">Message</span>
          <ChevronRight className="w-3 h-3 text-[#D8524B]" />
          <span className="bg-white px-1.5 py-0.5 rounded">Wait</span>
          <ChevronRight className="w-3 h-3 text-[#D8524B]" />
          <span className="bg-white px-1.5 py-0.5 rounded">Drip</span>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F8F8FF] text-[#010203]">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 select-none text-left">
        <div className="container mx-auto px-6 max-w-5xl">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 border-b border-gray-150 pb-8"
          >
            <span className="font-body font-medium text-xs uppercase tracking-wider text-[#D8524B] bg-[#D8524B]/5 px-3.5 py-1.5 rounded-full">
              What We Do
            </span>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#010203] mt-5 tracking-tight">
              Our Services
            </h1>
            <p className="font-sans text-sm sm:text-base text-gray-500 mt-2">
              WhatsApp infrastructure and automation, built for real businesses.
            </p>
          </motion.div>

          {/* Full-width Cards Rows */}
          <div className="flex flex-col gap-8">
            {expandedServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`relative rounded-[28px] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden ${
                  service.bgColor
                } ${service.bgColor === "bg-white" ? "border border-gray-100 shadow-sm" : ""}`}
              >
                {/* Visual Organic Blob inside Card */}
                {service.bgColor !== "bg-white" && (
                  <div className="absolute right-[-10%] top-[-10%] w-[50%] h-[120%] bg-white/10 rounded-full filter blur-[30px] pointer-events-none" />
                )}

                {/* Left Side: Content details */}
                <div className="flex-1 text-left relative z-10">
                  <span className={`text-[11px] font-body font-medium uppercase tracking-wider block mb-2 ${service.tagColor}`}>
                    {service.subtitle}
                  </span>
                  
                  <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203] tracking-tight">
                    {service.name}
                  </h2>
                  
                  <p className={`font-sans text-sm sm:text-[15px] mt-3 leading-relaxed max-w-xl ${service.textColor}`}>
                    {service.desc}
                  </p>

                  {/* Bullets */}
                  <ul className="flex flex-col gap-2.5 mt-6">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm font-sans text-gray-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D8524B] shrink-0 mt-2" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Side: Visual Illustration */}
                <div className="w-full md:w-[300px] shrink-0 flex items-center justify-center relative z-10 py-4 px-6 bg-white/40 border border-white/20 rounded-2xl backdrop-blur-sm min-h-[160px]">
                  {service.illustration}
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
