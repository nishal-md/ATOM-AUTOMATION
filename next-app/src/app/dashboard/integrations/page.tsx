"use client";

import React, { useState } from "react";
import { useWhatsApp, useConnectWhatsApp, useDisconnectWhatsApp } from "@/lib/hooks/useWhatsApp";
import { MessageCircle, ShieldCheck, CheckCircle2, AlertTriangle, RefreshCw, LogOut, Link2, ExternalLink } from "lucide-react";
import { useRouter } from "next/navigation";

export default function IntegrationsPage() {
  const { data: whatsapp, isLoading, refetch } = useWhatsApp();
  const disconnectMutation = useDisconnectWhatsApp();
  const router = useRouter();

  const [isDisconnectModalOpen, setIsDisconnectModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await refetch();
    } catch (e) {
      console.error(e);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnectMutation.mutateAsync();
      setIsDisconnectModalOpen(false);
    } catch (e) {
      alert("Failed to disconnect");
    }
  };

  const handleConnect = () => {
    router.push("/dashboard/connect");
  };

  // Mock list of future integrations
  const futureIntegrations = [
    {
      name: "Google Calendar",
      desc: "Automatically sync booking confirmations and class schedules to member calendars.",
      logo: "📅",
      status: "Coming Soon",
    },
    {
      name: "Stripe Billing",
      desc: "Trigger renewal alerts and failed payment notices instantly on subscription events.",
      logo: "💳",
      status: "Coming Soon",
    },
    {
      name: "HubSpot CRM",
      desc: "Sync business contacts, support histories, and conversation logs with CRM pipelines.",
      logo: "🤝",
      status: "Coming Soon",
    },
  ];

  return (
    <div className="flex flex-col gap-8 text-left animate-fade-in select-none">
      
      {/* Page Header */}
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203]">
          Integrations & Services
        </h1>
        <p className="font-sans text-sm text-gray-500 mt-1">
          Manage integrations with external services to support customer communication pipelines.
        </p>
      </div>

      {/* WhatsApp Integration Block */}
      <div className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-lg text-[#010203]">
                WhatsApp Business API
              </h2>
              <p className="font-sans text-xs text-gray-400">
                Official Meta Cloud API integration.
              </p>
            </div>
          </div>

          <span className={`px-3 py-1 rounded-full text-xs font-heading font-bold uppercase tracking-wider ${
            whatsapp?.status === "CONNECTED"
              ? "bg-emerald-50 border border-emerald-100 text-emerald-700"
              : "bg-amber-50 border border-amber-100 text-amber-600"
          }`}>
            {whatsapp?.status === "CONNECTED" ? "CONNECTED" : "DISCONNECTED"}
          </span>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-6">
            <div className="w-6 h-6 rounded-full border-2 border-[#D8524B] border-t-transparent animate-spin" />
          </div>
        ) : whatsapp?.status === "CONNECTED" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex flex-col gap-4">
              <div>
                <span className="font-sans font-bold text-[10px] text-gray-400 uppercase tracking-wider block">Connected Number</span>
                <span className="font-heading font-bold text-sm text-[#010203]">{whatsapp.phone_number}</span>
              </div>
              <div>
                <span className="font-sans font-bold text-[10px] text-gray-400 uppercase tracking-wider block">WABA Status</span>
                <span className="font-sans text-xs font-semibold text-emerald-600 flex items-center gap-1 mt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <span className="font-sans font-bold text-[10px] text-gray-400 uppercase tracking-wider block">WABA ID</span>
                <span className="font-mono text-xs text-gray-500">{whatsapp.waba_id}</span>
              </div>
              <div>
                <span className="font-sans font-bold text-[10px] text-gray-400 uppercase tracking-wider block">Connection Health</span>
                <span className="font-sans text-xs font-semibold text-emerald-600 flex items-center gap-1 mt-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Healthy
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4 justify-between">
              <div>
                <span className="font-sans font-bold text-[10px] text-gray-400 uppercase tracking-wider block">Permission Scope</span>
                <span className="font-sans text-xs text-gray-500 mt-1 block">Full sending capabilities</span>
              </div>
              
              <div className="flex gap-2 justify-end">
                <button
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="flex items-center gap-1 bg-white border border-gray-250 hover:bg-gray-50 text-[10px] font-heading font-bold text-gray-700 px-3 py-2 rounded-xl transition-all"
                >
                  <RefreshCw className={`w-3 h-3 ${isRefreshing ? "animate-spin" : ""}`} />
                  Refresh
                </button>
                <button
                  onClick={handleConnect}
                  className="flex items-center gap-1 bg-white border border-gray-250 hover:bg-gray-50 text-[10px] font-heading font-bold text-gray-700 px-3 py-2 rounded-xl transition-all"
                >
                  Reconnect
                </button>
                <button
                  onClick={() => setIsDisconnectModalOpen(true)}
                  className="flex items-center gap-1 bg-red-50 border border-red-100 hover:bg-red-100/50 text-[10px] font-heading font-bold text-red-600 px-3 py-2 rounded-xl transition-all"
                >
                  <LogOut className="w-3 h-3" />
                  Disconnect
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            <p className="font-sans text-sm text-gray-500 max-w-sm mx-auto mb-5">
              Connect your WhatsApp Business Account using Meta Cloud configurations to start triggering WhatsApp notifications.
            </p>
            <button
              onClick={handleConnect}
              className="inline-flex items-center gap-2 bg-[#D8524B] text-white hover:bg-[#c0433d] text-xs font-heading font-bold px-6 py-3 rounded-full transition-all"
            >
              Connect WhatsApp Business
            </button>
          </div>
        )}
      </div>

      {/* Future Integrations Architecture Section */}
      <div>
        <h3 className="font-heading font-bold text-base text-[#010203] mb-4">
          Add-on & Future Services
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {futureIntegrations.map((item) => (
            <div key={item.name} className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm flex flex-col justify-between opacity-80 hover:opacity-100 transition-opacity">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{item.logo}</span>
                  <span className="bg-gray-100 border border-gray-200 text-gray-500 px-2 py-0.5 rounded text-[9px] font-heading font-bold tracking-wider uppercase">
                    {item.status}
                  </span>
                </div>
                <h4 className="font-heading font-bold text-sm text-[#010203]">{item.name}</h4>
                <p className="font-sans text-xs text-gray-500 mt-2 leading-relaxed">{item.desc}</p>
              </div>

              <div className="border-t border-gray-100 pt-4 mt-5">
                <button
                  disabled
                  className="w-full flex items-center justify-center gap-1.5 bg-gray-50 text-gray-400 border border-gray-100 text-xs font-heading font-bold py-2 rounded-xl cursor-not-allowed"
                >
                  Configure Service
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Disconnect confirmation modal */}
      {isDisconnectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#010203]/40 backdrop-blur-sm">
          <div className="w-full max-w-[400px] bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-2xl text-left">
            <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 mb-5">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="font-heading font-extrabold text-xl text-[#010203]">
              Disconnect WhatsApp Account?
            </h3>
            <p className="font-sans text-xs sm:text-sm text-gray-500 mt-2.5 leading-relaxed">
              This action will revoke the active synchronization token with Meta. All automated workflows, renewal alerts, and appointment notifications will halt immediately.
            </p>

            <div className="flex items-center gap-3 mt-8">
              <button
                onClick={() => setIsDisconnectModalOpen(false)}
                className="w-1/2 bg-white border border-gray-250 text-gray-700 font-heading font-bold text-xs h-11 rounded-xl hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDisconnect}
                className="w-1/2 bg-[#D8524B] hover:bg-[#c0433d] text-white font-heading font-bold text-xs h-11 rounded-xl shadow-md"
              >
                Disconnect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
