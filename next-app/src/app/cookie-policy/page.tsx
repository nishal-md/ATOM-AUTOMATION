"use client";

import React from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { motion } from "framer-motion";

export default function CookiePolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8F8FF] text-[#010203]">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 select-none text-left">
        <div className="container mx-auto px-6 max-w-[720px]">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 border-b border-gray-150 pb-6"
          >
            <span className="font-body font-medium text-xs uppercase tracking-wider text-[#D8524B] bg-[#D8524B]/5 px-3.5 py-1.5 rounded-full">
              Legal
            </span>
            <h1 className="font-heading font-extrabold text-4xl text-[#010203] mt-5 tracking-tight">
              Cookie Policy
            </h1>
            <p className="font-sans text-xs text-gray-500 mt-2">
              Last updated: June 2026
            </p>
          </motion.div>

          {/* Cookie content */}
          <div className="font-sans text-gray-700 space-y-6 leading-relaxed text-[15px] sm:text-base">
            <p>
              Atom Automation uses cookies and similar technologies to operate our website and improve your experience.
            </p>

            <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight pt-4">
              Types of cookies we use:
            </h2>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Essential cookies</strong> — required for login sessions and core site functionality. Without these, your authentication status cannot be maintained across tab routes.
              </li>
              <li>
                <strong>Analytics cookies</strong> — help us understand how visitors use our site, so we can continuously optimize user workflows and dashboard pages.
              </li>
              <li>
                <strong>Preference cookies</strong> — remember your console layout settings (such as chosen visual dashboard tabs or custom triggers).
              </li>
            </ul>

            <p className="mt-4">
              We do not use cookies to sell personal data to third parties.
            </p>

            <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight pt-4">
              Managing cookies:
            </h2>
            <p>
              You can control or delete cookies through your browser settings. Disabling essential cookies may affect site functionality, including authentication stability during login processes.
            </p>

            <p className="pt-6 border-t border-gray-100 mt-8">
              For questions about our cookie use, contact <span className="font-semibold text-[#010203]">support@atomautomation.in</span>.
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
