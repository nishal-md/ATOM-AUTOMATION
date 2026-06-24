"use client";

import React from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { motion } from "framer-motion";

export default function TermsOfServicePage() {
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
              Terms of Service
            </h1>
            <p className="font-sans text-xs text-gray-500 mt-2">
              Last updated: June 2026
            </p>
          </motion.div>

          {/* Terms content */}
          <div className="font-sans text-gray-700 space-y-8 leading-relaxed text-[15px] sm:text-base">
            
            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                1. Acceptance of Terms
              </h2>
              <p>
                By creating an account or using Atom Automation&apos;s services, you agree to these Terms of Service. If you do not agree, do not use our services.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                2. Description of Service
              </h2>
              <p>
                Atom Automation provides WhatsApp Business API automation infrastructure, including but not limited to automated reminders, confirmations, AI agents, chatbots, and CRM integrations, operated through Meta&apos;s official WhatsApp Business Platform.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                3. User Responsibilities
              </h2>
              <p>You agree to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Provide accurate business and contact information</li>
                <li>Use the service only for legitimate business communication</li>
                <li>Comply with Meta&apos;s WhatsApp Business Policy and Commerce Policy at all times</li>
                <li>Obtain proper consent from your customers before sending automated messages</li>
                <li>Not use the service to send spam, unsolicited marketing, or misleading content</li>
                <li>Maintain the confidentiality of your account credentials</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                4. Service Limitations
              </h2>
              <p>We declare the following limitations:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Service availability depends in part on Meta&apos;s WhatsApp Business API uptime and is not guaranteed to be uninterrupted</li>
                <li>We reserve the right to modify, suspend, or discontinue features with reasonable notice</li>
                <li>Message delivery is subject to Meta&apos;s policies and rate limits</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                5. Billing Terms
              </h2>
              <p>Billing is governed as follows:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Subscription fees, where applicable, are billed in advance on a recurring basis</li>
                <li>Fees are non-refundable except where required by law</li>
                <li>We will provide advance notice of any pricing changes</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                6. Account Termination
              </h2>
              <p>Termination rules:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>You may cancel your account at any time by contacting support@atomautomation.in</li>
                <li>We reserve the right to suspend or terminate accounts that violate these Terms, Meta&apos;s policies, or applicable law</li>
                <li>Upon termination, your WhatsApp Business Account connection is revoked and automations stop running</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                7. Limitation of Liability
              </h2>
              <p>
                Atom Automation is not liable for indirect, incidental, or consequential damages arising from use of the service, to the maximum extent permitted by law.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                8. Governing Law
              </h2>
              <p>
                These Terms are governed by the laws of India.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                9. Changes to Terms
              </h2>
              <p>
                We may update these Terms periodically. Continued use of the service after changes constitutes acceptance.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                10. Contact
              </h2>
              <p>
                Questions about these Terms: <span className="font-semibold text-gray-900">support@atomautomation.in</span>
              </p>
            </section>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
