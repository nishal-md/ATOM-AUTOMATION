"use client";

import React, { useState } from "react";
import { useExecutions } from "@/lib/hooks/useExecutions";
import { useWorkflows } from "@/lib/hooks/useWorkflows";
import { Search, Filter, Calendar, CheckCircle2, XCircle, AlertTriangle, Clock } from "lucide-react";

export default function ExecutionsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [workflowId, setWorkflowId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [page, setPage] = useState(1);
  const limit = 10;

  const { data: listResponse, isLoading } = useExecutions({
    search,
    status,
    workflow_id: workflowId,
    start_date: startDate,
    end_date: endDate,
    page,
    limit,
  });

  const { data: workflowsList } = useWorkflows({ limit: 100 });
  const workflows = workflowsList?.data?.items || [];

  const executions = listResponse?.data?.items || [];
  const total = listResponse?.data?.total || 0;
  const totalPages = Math.ceil(total / limit);

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "success":
      case "delivered":
      case "read":
      case "sent":
        return (
          <span className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            {status}
          </span>
        );
      case "failed":
        return (
          <span className="inline-flex items-center gap-1 bg-red-50 border border-red-100 text-red-700 px-2 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider">
            <XCircle className="w-3.5 h-3.5 text-red-600" />
            Failed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 bg-amber-50 border border-amber-100 text-amber-700 px-2 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
            {status}
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col gap-8 text-left animate-fade-in select-none">
      
      {/* Header */}
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203]">
          Execution History
        </h1>
        <p className="font-sans text-sm text-gray-500 mt-1">
          Review real-time transaction history and status logs for all automated messages.
        </p>
      </div>

      {/* Advanced Filters Block */}
      <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Search */}
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search recipient or workflow..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#F8F8FF] border border-gray-200 pl-10 pr-4 py-2.5 rounded-xl text-xs font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>

          {/* Workflow Filter */}
          <select
            value={workflowId}
            onChange={(e) => setWorkflowId(e.target.value)}
            className="w-full bg-[#F8F8FF] border border-gray-200 px-3 py-2.5 rounded-xl text-xs font-heading font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30"
          >
            <option value="">All Workflows</option>
            {workflows.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full bg-[#F8F8FF] border border-gray-200 px-3 py-2.5 rounded-xl text-xs font-heading font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30"
          >
            <option value="">All Statuses</option>
            <option value="success">Success / Sent</option>
            <option value="failed">Failed</option>
            <option value="pending">Pending</option>
          </select>

          {/* Date Range Start */}
          <div className="flex gap-2">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-[#F8F8FF] border border-gray-200 px-3 py-2.5 rounded-xl text-xs font-sans text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30"
              title="Start Date"
            />
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full bg-[#F8F8FF] border border-gray-200 px-3 py-2.5 rounded-xl text-xs font-sans text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30"
              title="End Date"
            />
          </div>

        </div>
      </div>

      {/* List Table / Loading / Empty State */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-8 h-8 rounded-full border-4 border-[#D8524B] border-t-transparent animate-spin" />
          <span className="text-sm font-semibold text-gray-500">Loading execution logs...</span>
        </div>
      ) : executions.length === 0 ? (
        <div className="bg-white border border-gray-150 rounded-3xl p-12 text-center shadow-sm">
          <span className="text-4xl block mb-3">📋</span>
          <h3 className="font-heading font-bold text-lg text-[#010203]">No execution logs</h3>
          <p className="font-sans text-sm text-gray-500 mt-1 max-w-sm mx-auto">
            Once your automations begin triggering, detailed delivery logs will appear here.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-gray-150 rounded-3xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 bg-[#F8F8FF]">
                  <th className="px-6 py-4 font-heading font-bold text-xs uppercase tracking-wider text-gray-500">Workflow Name</th>
                  <th className="px-6 py-4 font-heading font-bold text-xs uppercase tracking-wider text-gray-500">Trigger Time</th>
                  <th className="px-6 py-4 font-heading font-bold text-xs uppercase tracking-wider text-gray-500">Recipient</th>
                  <th className="px-6 py-4 font-heading font-bold text-xs uppercase tracking-wider text-gray-500">Status</th>
                  <th className="px-6 py-4 font-heading font-bold text-xs uppercase tracking-wider text-gray-500">Delivery</th>
                  <th className="px-6 py-4 font-heading font-bold text-xs uppercase tracking-wider text-gray-500">Completion Time</th>
                  <th className="px-6 py-4 font-heading font-bold text-xs uppercase tracking-wider text-gray-500">Errors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-sans text-sm text-gray-700">
                {executions.map((e) => (
                  <tr key={e.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-[#010203]">{e.workflow_name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-550">
                      {new Date(e.trigger_time).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs">{e.recipient}</td>
                    <td className="px-6 py-4">{getStatusBadge(e.execution_status)}</td>
                    <td className="px-6 py-4 text-xs font-semibold">{e.delivery_status || "—"}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-500">
                      {e.completion_time ? new Date(e.completion_time).toLocaleTimeString() : "—"}
                    </td>
                    <td className="px-6 py-4 max-w-xs truncate text-xs text-red-500" title={e.error_message || ""}>
                      {e.error_message || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 py-5 border-t border-gray-100 bg-[#F8F8FF]/50">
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
      )}
    </div>
  );
}
