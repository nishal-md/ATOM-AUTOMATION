"use client";

import React from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { motion } from "framer-motion";
import { Lock, ShieldCheck, Database, Key, Info } from "lucide-react";

export default function SecurityPage() {
  const cards = [
    {
      title: "Encryption",
      desc: "All data is encrypted in transit using TLS 1.2+ and at rest using industry-standard AES-256 encryption.",
      icon: Lock,
    },
    {
      title: "Data Protection",
      desc: "Access to customer data is restricted on a need-to-know basis. We never store WhatsApp passwords or Meta account credentials.",
      icon: ShieldCheck,
    },
    {
      title: "Backups",
      desc: "Automated daily backups with redundant storage ensure your automation configurations and activity logs are never lost.",
      icon: Database,
    },
    {
      title: "Access Control",
      desc: "Role-based access control and authentication safeguards limit who can view or modify account data, internally and externally.",
      icon: Key,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#010203] text-white">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 select-none text-left relative overflow-hidden">
        {/* Subtle decorative glowing background shapes */}
        <div className="absolute top-[20%] left-[20%] w-[40vw] h-[30vh] bg-[#D8524B]/10 rounded-full filter blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[20%] w-[40vw] h-[30vh] bg-[#FFFFA7]/5 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16 border-b border-white/10 pb-8"
          >
            <span className="font-body font-medium text-xs uppercase tracking-wider text-[#D8524B] bg-[#D8524B]/10 px-3.5 py-1.5 rounded-full">
              Trust & Safety
            </span>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-white mt-5 tracking-tight">
              Security
            </h1>
            <p className="font-sans text-sm sm:text-base text-gray-400 mt-2">
              How we protect your business and your data.
            </p>
          </motion.div>

          {/* 2x2 Grid of dark visual cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {cards.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="bg-white/5 border border-white/10 rounded-3xl p-8 flex items-start gap-5 transition-all duration-300"
                >
                  {/* Icon container */}
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#D8524B]">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="flex flex-col">
                    <h3 className="font-heading font-bold text-lg text-white">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-gray-400 mt-2.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom notice box (Yellow #FFFFA7 background) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#FFFFA7] text-[#010203] border border-[#FFFFA7] rounded-[24px] p-6 sm:p-8 flex items-start gap-4 max-w-3xl mx-auto"
          >
            <Info className="w-6 h-6 text-[#D8524B] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-heading font-extrabold text-sm sm:text-base text-[#010203]">
                Meta OAuth Integration Policy
              </h4>
              <p className="font-sans text-xs sm:text-sm text-gray-650 mt-1 leading-relaxed">
                All WhatsApp authorization happens directly through Meta&apos;s official, secure OAuth process. Atom Automation never sees or stores your WhatsApp password.
              </p>
            </div>
          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
