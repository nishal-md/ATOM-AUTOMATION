"use client";

import React, { useState, useRef, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { useRouter } from "next/navigation";
import { ShieldAlert, ArrowRight, CheckCircle2, AlertTriangle, Key } from "lucide-react";

export default function ConnectWhatsAppPage() {
  const { connectWaba, wabaConnection } = useApp();
  const router = useRouter();
  
  const [activeStep, setActiveStep] = useState(1);
  const [showMetaPopup, setShowMetaPopup] = useState(false);
  const [isLinking, setIsLinking] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Simulated popup fields
  const [phoneNumber, setPhoneNumber] = useState("+91 98765 43210");
  const [wabaName, setWabaName] = useState("Bloom Wellness Dental");

  const stepsPreview = [
    { num: 1, title: "Trigger Authorization", desc: "Initiate secure handshake popup served by Meta." },
    { num: 2, title: "Select Number", desc: "Select which business number you wish to sync." },
    { num: 3, title: "Review Consent Scopes", desc: "Approve access to send templates & templates list." },
    { num: 4, title: "Activate Sync", desc: "Finalize link parameters inside console settings." },
  ];

  const handleStartMetaAuth = () => {
    setShowMetaPopup(true);
  };

  const handleSimulatedAuth = () => {
    setIsLinking(true);
    timerRef.current = setTimeout(async () => {
      await connectWaba(phoneNumber, wabaName);
      setIsLinking(false);
      setShowMetaPopup(false);
      router.push("/dashboard/connection");
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-8 text-left animate-fade-in select-none max-w-3xl mx-auto relative">
      
      {/* Step Indicators Bar */}
      <div className="flex items-center justify-between border-b border-gray-150 pb-5">
        <div>
          <span className="text-[10px] font-heading font-extrabold text-[#D8524B] uppercase tracking-widest">
            Step 1 of 4
          </span>
          <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-[#010203] mt-1">
            Connect WhatsApp Business
          </h1>
        </div>
        
        <div className="bg-[#D8524B]/5 text-[#D8524B] font-heading font-bold text-xs px-3.5 py-1.5 rounded-full">
          ⏱ ~3 minutes
        </div>
      </div>

      {/* Process Preview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stepsPreview.map((item) => (
          <div
            key={item.num}
            className={`border p-4 rounded-xl text-left flex flex-col justify-between min-h-[120px] transition-colors ${
              item.num === activeStep 
                ? "bg-white border-[#D8524B] shadow-sm" 
                : "bg-white/50 border-gray-150"
            }`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-heading font-bold text-xs ${
              item.num === activeStep ? "bg-[#D8524B] text-white" : "bg-gray-100 text-gray-400"
            }`}>
              {item.num}
            </span>
            <div className="mt-3">
              <h3 className="font-heading font-bold text-xs text-[#010203] leading-tight">{item.title}</h3>
              <p className="font-sans text-[10px] text-gray-400 mt-1 leading-normal">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Security Yellow Notice Box */}
      <div className="bg-[#FFFFA7] text-[#010203] border border-[#FFFFA7] rounded-2xl p-5 flex items-start gap-4">
        <ShieldAlert className="w-5.5 h-5.5 text-[#D8524B] shrink-0 mt-0.5" />
        <div className="text-xs font-sans leading-relaxed">
          <span className="font-bold block mb-0.5">Secure Meta Authorization Handshake</span>
          Meta handles all authentication details directly. Atom Automation never sees, requests, or stores your logins or account passwords. Access token parameters can be terminated at any moment.
        </div>
      </div>

      {/* Consent review details checklist */}
      <div className="bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 shadow-sm">
        <h2 className="font-heading font-bold text-base text-[#010203] border-b border-gray-100 pb-4 mb-4">
          Permissions Scope Overview
        </h2>
        
        <ul className="flex flex-col gap-3">
          {[
            "Transmit template notification alerts",
            "Access business profile status details",
            "Review synchronizations & logs status logs",
          ].map((item) => (
            <li key={item} className="flex items-center gap-3 text-xs sm:text-sm font-sans text-gray-650">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <button
        onClick={handleStartMetaAuth}
        className="w-full flex items-center justify-center gap-2 bg-[#D8524B] text-white hover:bg-[#c0433d] font-heading font-bold text-sm h-[52px] rounded-full shadow-lg shadow-[#D8524B]/10 hover:shadow-xl hover:shadow-[#D8524B]/20 transition-all duration-200"
      >
        Continue with Meta
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* Simulated Meta Popup Window Overlay */}
      {showMetaPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010203]/50 backdrop-blur-sm select-none">
          <div className="w-full max-w-[460px] bg-white border border-gray-200 rounded-[24px] shadow-2xl text-left overflow-hidden animate-slide-up flex flex-col">
            
            {/* Meta Header */}
            <div className="bg-[#1877F2] text-white px-6 py-4 flex items-center justify-between">
              <span className="font-heading font-bold text-sm tracking-wide flex items-center gap-2">
                {/* Simulated Facebook icon */}
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Log In with Facebook
              </span>
              
              <button
                onClick={() => setShowMetaPopup(false)}
                className="text-white/80 hover:text-white font-sans text-sm focus:outline-none"
              >
                Close
              </button>
            </div>

            {/* Popup content */}
            <div className="p-6 flex-1 flex flex-col gap-5 bg-gray-50/50">
              <div className="flex items-start gap-3 border-b border-gray-150 pb-4">
                <span className="w-10 h-10 rounded-full bg-[#1877F2]/5 flex items-center justify-center font-heading font-black text-lg text-[#1877F2]">A</span>
                <div>
                  <span className="font-heading font-bold text-xs text-gray-400 block">LINK REQUEST</span>
                  <h3 className="font-heading font-bold text-sm text-[#010203] leading-tight">
                    Atom Automation requests WhatsApp Sync Permissions
                  </h3>
                </div>
              </div>

              {/* Form Input fields */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="font-heading font-bold text-[10px] text-gray-500 uppercase tracking-wide">
                    WhatsApp Business Display Name
                  </label>
                  <input
                    type="text"
                    value={wabaName}
                    onChange={(e) => setWabaName(e.target.value)}
                    className="w-full bg-white border border-gray-200 px-3 py-2.5 rounded-lg text-xs font-sans text-[#010203] focus:outline-none focus:border-[#1877F2]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-heading font-bold text-[10px] text-gray-500 uppercase tracking-wide">
                    Verified Business Phone Number
                  </label>
                  <input
                    type="text"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-white border border-gray-200 px-3 py-2.5 rounded-lg text-xs font-sans text-[#010203] focus:outline-none focus:border-[#1877F2]"
                  />
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-4 rounded-xl flex gap-3 items-start mt-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <div className="text-[11px] font-sans leading-relaxed">
                  <span className="font-bold block">Meta Verified Connection</span>
                  This credential will be linked to the Meta Business profile. You authorize Atom Automation to send notification templates to this number.
                </div>
              </div>
            </div>

            {/* Popup footer */}
            <div className="bg-white border-t border-gray-150 p-4 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowMetaPopup(false)}
                className="bg-white border border-gray-250 text-gray-700 font-heading font-bold text-xs h-10 px-4 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              
              <button
                onClick={handleSimulatedAuth}
                disabled={isLinking}
                className="bg-[#1877F2] text-white font-heading font-bold text-xs h-10 px-6 rounded-lg shadow hover:bg-[#166fe5] disabled:opacity-50 flex items-center justify-center"
              >
                {isLinking ? "Synchronizing..." : "Approve Sync"}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
const ShieldCheck = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 11 2 2 4-4" />
  </svg>
);
