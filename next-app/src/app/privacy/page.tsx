"use client";

import React from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { motion } from "framer-motion";

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="font-sans text-xs text-gray-500 mt-2">
              Last updated: June 2026
            </p>
          </motion.div>

          {/* Policy content */}
          <div className="font-sans text-gray-700 space-y-8 leading-relaxed text-[15px] sm:text-base">
            
            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                1. Introduction
              </h2>
              <p>
                Atom Automation (&ldquo;we,&rdquo; &ldquo;us,&rdquo; &ldquo;our&rdquo;) operates atomautomation.in and provides WhatsApp Business API automation services. This Privacy Policy explains how we collect, use, store, and protect information when you use our services.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                2. Information We Collect
              </h2>
              <p>We collect the following categories of information:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Business account information (business name, email, phone number) provided during signup</li>
                <li>WhatsApp Business Account metadata authorized through Meta&apos;s official API, limited to what is required to operate the automations you enable</li>
                <li>Message delivery data (timestamps, delivery status) for automations you configure</li>
                <li>Usage data (login activity, feature usage) to maintain and improve the service</li>
                <li>Contact form submissions</li>
              </ul>
              
              <p className="font-semibold text-[#010203] mt-4">We do NOT collect, store, or access:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Your WhatsApp password or Meta account credentials</li>
                <li>Personal WhatsApp messages outside your authorized Business Account</li>
                <li>Payment card details (processed by third-party payment processors only)</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                3. How We Store Information
              </h2>
              <p>
                Data is stored on secure cloud infrastructure with encryption at rest and in transit (see our Security page for details). Access is restricted to authorized personnel only, on a need-to-know basis.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                4. How We Use Information
              </h2>
              <p>We use collected information to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Operate the WhatsApp automation services you configure</li>
                <li>Send automated messages on your behalf, as authorized by you</li>
                <li>Maintain and improve service reliability</li>
                <li>Respond to support requests</li>
                <li>Comply with legal obligations</li>
              </ul>
              <p>We do not sell your data or your customers&apos; data to third parties.</p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                5. Data Sharing
              </h2>
              <p>We share data only with:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Meta, as required to operate the WhatsApp Business API integration you authorize</li>
                <li>Service providers who help us operate our infrastructure (e.g., cloud hosting), under confidentiality obligations</li>
                <li>Law enforcement, only when legally required</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                6. Data Retention
              </h2>
              <p>
                We retain account and message-log data for as long as your account is active, and for a reasonable period afterward to comply with legal obligations, after which it is deleted.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                7. Your Rights
              </h2>
              <p>You may request:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>A copy of the data we hold about your account</li>
                <li>Correction of inaccurate data</li>
                <li>Deletion of your account and associated data (see our Data Deletion page)</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                8. Children&apos;s Privacy
              </h2>
              <p>
                Our services are intended for businesses and are not directed at individuals under 18.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                9. Changes to This Policy
              </h2>
              <p>
                We may update this policy periodically. Material changes will be communicated via email or a notice on this page.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] tracking-tight">
                10. Contact Us
              </h2>
              <p>
                For privacy questions, contact <span className="font-semibold text-gray-900">support@atomautomation.in</span>.
              </p>
            </section>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
