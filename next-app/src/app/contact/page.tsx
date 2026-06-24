"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, MapPin, Clock, Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  businessName: z.string().min(2, "Please enter your business name"),
  message: z.string().min(5, "Please enter a message (at least 5 characters)"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setSubmitSuccess(true);
    reset();
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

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
              Contact
            </span>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#010203] mt-5 tracking-tight">
              Get in Touch
            </h1>
            <p className="font-sans text-sm sm:text-base text-gray-500 mt-2">
              Questions about WhatsApp automation for your business? We&apos;re here to help.
            </p>
          </motion.div>

          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: Contact details card (5 cols) */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 bg-white border border-gray-150 rounded-[24px] p-8 flex flex-col justify-between shadow-sm min-h-[360px]"
            >
              <div>
                <h3 className="font-heading font-bold text-lg text-[#010203] border-b border-gray-100 pb-3 mb-6">
                  Support Coordinates
                </h3>

                <div className="flex flex-col gap-6 text-sm font-sans text-gray-650">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#D8524B] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-[#010203] block text-xs uppercase tracking-wider text-gray-400">Email Address</span>
                      <span className="select-all text-[15px]">support@atomautomation.in</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#D8524B] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-[#010203] block text-xs uppercase tracking-wider text-gray-400">Phone Support</span>
                      <span className="select-all text-[15px]">+91 94920 19371</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#D8524B] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-[#010203] block text-xs uppercase tracking-wider text-gray-400">Office Location</span>
                      <span className="text-[15px]">Andhra Pradesh, India</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Support hours */}
              <div className="mt-8 border-t border-gray-100 pt-6 flex items-start gap-3 text-sm font-sans text-gray-500">
                <Clock className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-gray-700 block text-xs uppercase tracking-wider">Support Hours</span>
                  <span>Mon–Sat, 9:00 AM – 7:00 PM IST</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Contact form (7 cols) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 bg-white border border-gray-150 rounded-[24px] p-8 shadow-sm"
            >
              <h3 className="font-heading font-bold text-lg text-[#010203] border-b border-gray-100 pb-3 mb-6">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">Your Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      {...register("name")}
                      className={`w-full bg-[#F8F8FF] border px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] ${
                        errors.name ? "border-red-400" : "border-gray-200"
                      }`}
                    />
                    {errors.name && <span className="text-[10px] font-bold text-red-500 mt-0.5">{errors.name.message}</span>}
                  </div>

                  {/* Business Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">Business Name</label>
                    <input
                      type="text"
                      placeholder="Apex Dental Care"
                      {...register("businessName")}
                      className={`w-full bg-[#F8F8FF] border px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] ${
                        errors.businessName ? "border-red-400" : "border-gray-200"
                      }`}
                    />
                    {errors.businessName && <span className="text-[10px] font-bold text-red-500 mt-0.5">{errors.businessName.message}</span>}
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">Business Email</label>
                  <input
                    type="email"
                    placeholder="john@company.com"
                    {...register("email")}
                    className={`w-full bg-[#F8F8FF] border px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] ${
                      errors.email ? "border-red-400" : "border-gray-200"
                    }`}
                  />
                  {errors.email && <span className="text-[10px] font-bold text-red-500 mt-0.5">{errors.email.message}</span>}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">Message details</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about the reminders, updates, or API setups you want to automate..."
                    {...register("message")}
                    className={`w-full bg-[#F8F8FF] border px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] resize-none ${
                      errors.message ? "border-red-400" : "border-gray-200"
                    }`}
                  />
                  {errors.message && <span className="text-[10px] font-bold text-red-500 mt-0.5">{errors.message.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-[#D8524B] text-white hover:bg-[#c0433d] font-heading font-bold text-xs h-[48px] rounded-xl shadow-md transition-colors duration-150 mt-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>

              {/* Success Notification */}
              {submitSuccess && (
                <div className="mt-4 bg-emerald-50 border border-emerald-100 text-emerald-700 p-4 rounded-xl text-xs font-sans flex items-center gap-2.5">
                  <Sparkles className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                  Thanks — we&apos;ll get back to you within 24 hours.
                </div>
              )}
            </motion.div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
