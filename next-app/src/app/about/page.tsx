"use client";

import React from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { motion } from "framer-motion";
import { Building2, Goal, Eye, Heart } from "lucide-react";

export default function AboutPage() {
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
              About Us
            </span>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#010203] mt-5 tracking-tight">
              About Atom Automation
            </h1>
            <p className="font-sans text-sm sm:text-base text-gray-500 mt-2">
              Learn about our story, mission, and the communication infrastructure we build.
            </p>
          </motion.div>

          {/* Sections List */}
          <div className="flex flex-col gap-12 font-sans text-[15px] sm:text-base text-[#4A4A5A] leading-relaxed">
            
            {/* Our Story */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-3"
            >
              <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[#010203] flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#D8524B]" />
                Our Story
              </h2>
              <p>
                Atom Automation was built to solve a simple problem: small and medium businesses spend hours every week sending the same WhatsApp messages by hand — reminders, confirmations, follow-ups. We built the infrastructure to automate that conversation, securely, through Meta&apos;s official WhatsApp Business API, so businesses can focus on running their business instead of managing a chat inbox.
              </p>
            </motion.section>

            {/* What We Do */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-3"
            >
              <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[#010203] flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#D8524B]" />
                What We Do
              </h2>
              <p>
                We are a WhatsApp Business technology provider offering automation infrastructure, AI-powered customer support agents, chatbots, CRM integrations, and API services for businesses across industries — from gyms and clinics to salons and restaurants.
              </p>
            </motion.section>

            {/* Mission & Vision Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-b border-gray-150 py-10 my-4">
              {/* Mission */}
              <motion.div
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-3"
              >
                <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] flex items-center gap-2">
                  <Goal className="w-5 h-5 text-[#D8524B]" />
                  Mission
                </h3>
                <p className="text-sm">
                  To make professional, automated customer communication accessible to every business, regardless of technical expertise.
                </p>
              </motion.div>

              {/* Vision */}
              <motion.div
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-3"
              >
                <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] flex items-center gap-2">
                  <Eye className="w-5 h-5 text-[#D8524B]" />
                  Vision
                </h3>
                <p className="text-sm">
                  A world where every business — large or small — can run reliable, real-time customer communication without needing a development team.
                </p>
              </motion.div>
            </div>

            {/* Section 5: Registered Business Information (small card, bordered) */}
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 max-w-xl mx-auto w-full shadow-sm"
            >
              <h3 className="font-heading font-bold text-base text-[#010203] border-b border-gray-100 pb-3 mb-4">
                Registered Business Information
              </h3>
              
              <ul className="flex flex-col gap-2.5 text-xs sm:text-sm font-sans text-gray-500">
                <li className="flex items-center justify-between">
                  <span className="font-semibold text-gray-400">Business Name</span>
                  <span className="font-bold text-[#010203]">Atom Automation</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-semibold text-gray-400">Location</span>
                  <span className="font-bold text-[#010203]">Andhra Pradesh, India</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-semibold text-gray-400">Infrastructure</span>
                  <span className="font-bold text-[#010203]">Meta&apos;s Official WhatsApp Platform</span>
                </li>
              </ul>
            </motion.section>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
