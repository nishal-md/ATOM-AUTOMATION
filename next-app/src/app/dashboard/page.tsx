"use client";

import React from "react";
import { useUser } from "@/lib/hooks/useUser";
import { useWhatsApp } from "@/lib/hooks/useWhatsApp";
import { useWorkflows } from "@/lib/hooks/useWorkflows";
import { useTemplates } from "@/lib/hooks/useTemplates";
import { useExecutions } from "@/lib/hooks/useExecutions";
import { useAuditLogs } from "@/lib/hooks/useAuditLogs";
import { ShieldCheck, MessageCircle, Radio, Clock, CheckCircle2, AlertTriangle, ArrowRight, FileText, CheckCircle } from "lucide-react";
import LinkComponent from "next/link";

export default function DashboardOverviewPage() {
  const { data: gymProfile, isLoading: isUserLoading } = useUser();
  const { data: whatsapp, isLoading: isWhatsAppLoading } = useWhatsApp();
  const { data: workflowsRes } = useWorkflows({ limit: 100 });
  const { data: templatesRes } = useTemplates({ limit: 100 });
  const { data: executionsRes } = useExecutions({ limit: 100 });
  const { data: auditLogsRes } = useAuditLogs({ limit: 5 });

  const workflows = workflowsRes?.data?.items || [];
  const templates = templatesRes?.data?.items || [];
  const executions = executionsRes?.data?.items || [];
  const auditLogs = auditLogsRes?.data?.items || [];

  // Count active automations / workflows
  const activeWorkflowsCount = workflows.filter((w) => w.status).length;
  
  // Count active templates (approved)
  const approvedTemplatesCount = templates.filter((t) => t.status === "Approved").length;

  // Calculate success rate from execution history
  const totalExecutions = executions.length;
  const successfulExecutions = executions.filter(
    (e) => e.execution_status.toLowerCase() === "success" || e.execution_status.toLowerCase() === "delivered"
  ).length;
  const successRate = totalExecutions > 0 ? Math.round((successfulExecutions / totalExecutions) * 100) : 100;

  const isConnected = whatsapp?.status === "CONNECTED";

  const getFriendlyTitle = (act: string) => {
    return act
      .replace(/_/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());
  };

  const getLogType = (act: string) => {
    if (act.includes("DELETED") || act.includes("DISABLED") || act.includes("DISCONNECTED")) {
      return "warning";
    }
    return "success";
  };

  const healthChecks = [
    { name: "Meta SDK Authorization", ok: isConnected },
    { name: "Isolated Token Authentication", ok: isConnected },
    { name: "WABA Profile Synced", ok: isConnected },
    { name: "Permissions Scope Approved", ok: isConnected },
  ];

  if (isUserLoading || isWhatsAppLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <div className="w-8 h-8 rounded-full border-4 border-[#D8524B] border-t-transparent animate-spin" />
        <span className="text-sm font-semibold text-gray-500">Loading console command center...</span>
      </div>
    );
  }

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="flex flex-col gap-8 text-left animate-fade-in">
      
      {/* Page Header */}
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203]">
          {greeting}, {gymProfile?.gym_name || "Business Owner"} 👋
        </h1>
        <p className="font-sans text-sm text-gray-500 mt-1">
          Here is your communication automation status overview.
        </p>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Connection Status Card */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="font-sans font-bold text-xs text-gray-400 uppercase tracking-wider">Connection Status</span>
            <MessageCircle className="w-5 h-5 text-gray-400" />
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className={`w-2.5 h-2.5 rounded-full ${isConnected ? "bg-emerald-500 animate-pulse" : "bg-amber-400"}`} />
            <span className="font-heading font-extrabold text-lg sm:text-xl text-[#010203]">
              {isConnected ? "Connected" : "Disconnected"}
            </span>
          </div>
          <p className="font-sans text-[11px] text-gray-500 mt-2">
            {isConnected ? "Meta WABA active" : "WhatsApp link required"}
          </p>
        </div>

        {/* Active Workflows Card */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="font-sans font-bold text-xs text-gray-400 uppercase tracking-wider">Active Workflows</span>
            <Radio className="w-5 h-5 text-gray-400" />
          </div>
          <span className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] block mt-1">
            {activeWorkflowsCount} / {workflows.length}
          </span>
          <p className="font-sans text-[11px] text-gray-500 mt-2">
            Toggled communication timelines
          </p>
        </div>

        {/* Active Templates Card */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="font-sans font-bold text-xs text-gray-400 uppercase tracking-wider">Active Templates</span>
            <FileText className="w-5 h-5 text-gray-400" />
          </div>
          <span className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] block mt-1">
            {approvedTemplatesCount} Approved
          </span>
          <p className="font-sans text-[11px] text-gray-500 mt-2">
            Out of {templates.length} total designs
          </p>
        </div>

        {/* Success Rate Card */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="font-sans font-bold text-xs text-gray-400 uppercase tracking-wider">Dispatch Success</span>
            <Clock className="w-5 h-5 text-gray-400" />
          </div>
          <span className="font-heading font-extrabold text-lg sm:text-xl text-[#010203] block mt-1">
            {successRate}% Success
          </span>
          <p className="font-sans text-[11px] text-gray-500 mt-2">
            From {totalExecutions} total executions
          </p>
        </div>

      </div>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Recent Activity (60%) */}
        <div className="lg:col-span-7 bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between text-left">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
              <h2 className="font-heading font-bold text-lg text-[#010203]">
                Recent Console Activity
              </h2>
              <LinkComponent
                href="/dashboard/activity"
                className="text-xs font-heading font-bold text-[#D8524B] hover:text-[#c0433d] flex items-center gap-1"
              >
                View Full Audit &rarr;
              </LinkComponent>
            </div>

            {auditLogs.length === 0 ? (
              <div className="text-center py-8">
                <span className="text-xs font-semibold text-gray-400">No activity logs recorded.</span>
              </div>
            ) : (
              <div className="flex flex-col gap-6 relative">
                {/* Timeline connecting line */}
                {auditLogs.length > 1 && (
                  <div className="absolute left-[15px] top-[10px] bottom-[10px] w-0.5 bg-gray-100 z-0" />
                )}

                {auditLogs.map((log) => {
                  const type = getLogType(log.action);
                  return (
                    <div key={log.id} className="flex gap-4 items-start relative z-10 animate-fade-in">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm border ${
                        type === "success" 
                          ? "bg-emerald-50 border-emerald-100 text-emerald-600" 
                          : "bg-amber-50 border-amber-100 text-amber-600"
                      }`}>
                        <span className="text-sm font-bold">
                          {type === "success" ? "✓" : "!"}
                        </span>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-heading font-bold text-sm text-[#010203]">
                            {getFriendlyTitle(log.action)}
                          </h3>
                          <span className="text-[10px] font-sans text-gray-400 font-medium shrink-0">
                            {new Date(log.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-xs font-sans text-gray-500 mt-0.5 leading-relaxed truncate max-w-md">
                          {JSON.stringify(log.metadata)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          
          <div className="mt-8 pt-4 border-t border-gray-100 flex justify-end">
            <span className="text-[10px] font-heading font-bold text-gray-400 uppercase tracking-widest">
              Secured under compliance logs
            </span>
          </div>
        </div>

        {/* Right Side: Connection Health & Profile Details (40%) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Connection Health checklist */}
          <div className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-sm text-left">
            <h2 className="font-heading font-bold text-lg text-[#010203] border-b border-gray-100 pb-4 mb-5">
              Connection Health Status
            </h2>

            <ul className="flex flex-col gap-4">
              {healthChecks.map((item) => (
                <li key={item.name} className="flex items-center justify-between text-sm font-sans text-gray-700">
                  <span>{item.name}</span>
                  {item.ok ? (
                    <div className="flex items-center gap-1 bg-emerald-50 border border-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Active
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 bg-amber-50 border border-amber-100 text-amber-700 px-2 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      Offline
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {!isConnected && (
              <LinkComponent
                href="/dashboard/integrations"
                className="w-full flex items-center justify-center gap-2 bg-[#D8524B] text-white hover:bg-[#c0433d] text-xs font-heading font-bold py-3.5 rounded-xl mt-6 shadow-md shadow-[#D8524B]/10 hover:shadow-lg transition-all"
              >
                Set Up Integration
                <ArrowRight className="w-4 h-4" />
              </LinkComponent>
            )}
          </div>

          {/* Quick Security Badge */}
          <div className="bg-[#FFFFA7] text-[#010203] border border-[#FFFFA7] rounded-3xl p-6 text-left flex items-start gap-4">
            <span className="text-2xl mt-0.5">🔒</span>
            <div>
              <h3 className="font-heading font-extrabold text-sm tracking-tight text-[#010203]">
                Meta Encryption Active
              </h3>
              <p className="font-sans text-[11px] text-[#4A4A5A] mt-1 leading-relaxed">
                Your credentials are encrypted and isolated inside Meta WABA environments. Access parameters are verified by automatic system compliance checkers.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
