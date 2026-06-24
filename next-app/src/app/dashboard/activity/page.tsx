"use client";

import React, { useState } from "react";
import { useAuditLogs } from "@/lib/hooks/useAuditLogs";
import { ListFilter, ShieldAlert, CheckCircle2, RefreshCw } from "lucide-react";

export default function ActivityLogPage() {
  const [action, setAction] = useState("");
  const [page, setPage] = useState(1);
  const limit = 15;

  const { data: listResponse, isLoading, refetch } = useAuditLogs({
    action: action || undefined,
    page,
    limit,
  });

  const logs = listResponse?.data?.items || [];
  const total = listResponse?.data?.total || 0;
  const totalPages = Math.ceil(total / limit);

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

  return (
    <div className="flex flex-col gap-8 text-left animate-fade-in select-none">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-150 pb-5">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203]">
            Security Audit Trail
          </h1>
          <p className="font-sans text-sm text-gray-500 mt-1">
            Chronological audit logs tracking integration connections, workflows, and template changes.
          </p>
        </div>

        <button
          onClick={() => refetch()}
          className="flex items-center gap-1.5 bg-white border border-gray-200 hover:bg-gray-50 text-xs font-heading font-bold text-gray-700 px-4 py-2.5 rounded-xl transition-all self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-gray-400 ${isLoading ? "animate-spin" : ""}`} />
          Refresh Audit Trail
        </button>
      </div>

      {/* Filter Options */}
      <div className="flex items-center gap-3">
        <ListFilter className="w-4 h-4 text-gray-400 mr-1" />
        
        <select
          value={action}
          onChange={(e) => {
            setAction(e.target.value);
            setPage(1);
          }}
          className="bg-white border border-gray-200 px-3 py-2 rounded-xl text-xs font-heading font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30"
        >
          <option value="">All Audit Events</option>
          <option value="USER_LOGIN">User Login</option>
          <option value="USER_LOGOUT">User Logout</option>
          <option value="GYM_UPDATED">Organization Update</option>
          <option value="TEMPLATE_CREATED">Template Created</option>
          <option value="TEMPLATE_UPDATED">Template Updated</option>
          <option value="TEMPLATE_DELETED">Template Deleted</option>
          <option value="WORKFLOW_CREATED">Workflow Created</option>
          <option value="WORKFLOW_UPDATED">Workflow Updated</option>
          <option value="WORKFLOW_DELETED">Workflow Deleted</option>
          <option value="AUTOMATION_ENABLED">Automation Enabled</option>
          <option value="AUTOMATION_DISABLED">Automation Disabled</option>
        </select>
      </div>

      {/* Audit Log Timeline Card */}
      <div className="bg-white border border-gray-150 rounded-2xl p-6 sm:p-8 shadow-sm text-left relative overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="w-6 h-6 rounded-full border-2 border-[#D8524B] border-t-transparent animate-spin" />
          </div>
        ) : logs.length === 0 ? (
          <div className="text-center py-12">
            <span className="text-sm font-semibold text-gray-450">No logs found matching filter criteria.</span>
          </div>
        ) : (
          <div className="flex flex-col gap-6 relative">
            {/* Connecting Timeline Line */}
            {logs.length > 1 && (
              <div className="absolute left-[15px] top-[10px] bottom-[10px] w-0.5 bg-gray-100 z-0" />
            )}

            {logs.map((log) => {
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
                        {new Date(log.created_at).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs font-sans text-gray-500 mt-0.5 leading-relaxed">
                      Event triggered successfully. Parameters:{" "}
                      <span className="font-mono text-[10px] bg-gray-50 px-1 py-0.5 rounded border border-gray-100">
                        {JSON.stringify(log.metadata)}
                      </span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pagination controls */}
      {!isLoading && totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-heading font-bold text-gray-600 bg-white hover:bg-gray-50 disabled:opacity-40 transition-colors"
          >
            Previous
          </button>
          <span className="text-xs font-sans text-gray-500">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-heading font-bold text-gray-600 bg-white hover:bg-gray-50 disabled:opacity-40 transition-colors"
          >
            Next
          </button>
        </div>
      )}

    </div>
  );
}
