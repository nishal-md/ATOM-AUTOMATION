"use client";

import React from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { motion } from "framer-motion";
import { Info, Mail, Phone, Trash2 } from "lucide-react";

export default function DataDeletionPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8F8FF] text-[#010203]">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 select-none text-left">
        <div className="container mx-auto px-6 max-w-3xl">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 border-b border-gray-150 pb-6 text-center md:text-left"
          >
            <span className="font-body font-medium text-xs uppercase tracking-wider text-[#D8524B] bg-[#D8524B]/5 px-3.5 py-1.5 rounded-full block md:inline w-fit mx-auto md:mx-0">
              Compliance
            </span>
            <h1 className="font-heading font-extrabold text-4xl text-[#010203] mt-5 tracking-tight">
              Data Deletion Instructions
            </h1>
            <p className="font-sans text-sm text-gray-500 mt-2">
              How to request deletion of your account and data.
            </p>
          </motion.div>

          {/* Centered Instruction Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-gray-150 rounded-[28px] p-8 sm:p-12 shadow-sm text-left relative z-10 overflow-hidden"
          >
            {/* Soft decorative background glows */}
            <div className="absolute right-0 top-0 w-[40%] h-[40%] bg-gradient-to-br from-[#D8524B]/5 to-transparent rounded-full filter blur-[40px] pointer-events-none" />

            <div className="flex items-center gap-3.5 border-b border-gray-100 pb-5 mb-8">
              <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-[#D8524B]">
                <Trash2 className="w-5.5 h-5.5" />
              </div>
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                Account & Data Deletion
              </h2>
            </div>

            <p className="font-sans text-[15px] text-[#4A4A5A] leading-relaxed mb-8">
              You may request deletion of your account and all associated data at any time.
            </p>

            {/* How to request */}
            <div className="mb-8">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">
                How to request deletion
              </h3>
              
              <ul className="flex flex-col gap-4 font-sans text-sm sm:text-[15px] text-gray-700">
                <li className="flex gap-3">
                  <span className="font-heading font-black text-[#D8524B]">1.</span>
                  <span>Email <span className="font-semibold text-gray-900 select-all">support@atomautomation.in</span> with the subject line <strong>&ldquo;Data Deletion Request&rdquo;</strong>.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-heading font-black text-[#D8524B]">2.</span>
                  <span>Include your registered business email and WhatsApp Business phone number.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-heading font-black text-[#D8524B]">3.</span>
                  <span>We will confirm your request within 48 hours.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-heading font-black text-[#D8524B]">4.</span>
                  <span>Your account, connection authorization, and associated data will be permanently deleted within 30 days.</span>
                </li>
              </ul>
            </div>

            {/* What gets deleted */}
            <div className="border-t border-gray-100 pt-8 mb-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-gray-400 mb-3">
                  What gets deleted
                </h3>
                <ul className="list-disc pl-5 font-sans text-xs sm:text-sm text-gray-600 space-y-2">
                  <li>Your business account information</li>
                  <li>WhatsApp Business Account connection authorization</li>
                  <li>Message logs and activity history</li>
                  <li>Any data stored in our systems associated with your account</li>
                </ul>
              </div>

              <div>
                <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-gray-400 mb-3">
                  What is not affected
                </h3>
                <ul className="list-disc pl-5 font-sans text-xs sm:text-sm text-gray-600 space-y-2">
                  <li>Messages already delivered through WhatsApp (governed by Meta&apos;s own retention policies)</li>
                  <li>Data we are legally required to retain for compliance purposes, retained only for the legally required period</li>
                </ul>
              </div>
            </div>

            {/* Info footer */}
            <div className="bg-[#F8F8FF] border border-gray-150 rounded-2xl p-5 flex items-start gap-4">
              <Info className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
              <div className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed">
                For questions, contact <span className="font-semibold text-gray-900 select-all">support@atomautomation.in</span> or call <span className="font-semibold text-gray-900 select-all">+91 94920 19371</span>.
              </div>
            </div>

          </motion.div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
