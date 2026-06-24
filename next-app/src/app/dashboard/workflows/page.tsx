"use client";

import React, { useState } from "react";
import { useWorkflows, useCreateWorkflow, useUpdateWorkflow, useDeleteWorkflow, Workflow } from "@/lib/hooks/useWorkflows";
import { Plus, Search, Radio, Edit3, Trash2, Power, PowerOff, X, Check, HelpCircle } from "lucide-react";

export default function WorkflowsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 6;

  const { data: listResponse, isLoading } = useWorkflows({
    search,
    page,
    limit,
  });

  const createWorkflowMutation = useCreateWorkflow();
  const updateWorkflowMutation = useUpdateWorkflow();
  const deleteWorkflowMutation = useDeleteWorkflow();

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWorkflow, setEditingWorkflow] = useState<Workflow | null>(null);
  const [name, setName] = useState("");
  const [trigger, setTrigger] = useState("Membership expires in 7 days");
  const [conditions, setConditions] = useState("Membership active");
  const [actionInput, setActionInput] = useState("Send reminder, Wait 3 days, Send follow-up");
  const [errorMsg, setErrorMsg] = useState("");

  const workflows = listResponse?.data?.items || [];
  const total = listResponse?.data?.total || 0;
  const totalPages = Math.ceil(total / limit);

  const openCreateModal = () => {
    setEditingWorkflow(null);
    setName("");
    setTrigger("Membership expires in 7 days");
    setConditions("Membership active");
    setActionInput("Send reminder, Wait 3 days, Send follow-up");
    setErrorMsg("");
    setIsModalOpen(true);
  };

  const openEditModal = (w: Workflow) => {
    setEditingWorkflow(w);
    setName(w.name);
    setTrigger(w.trigger);
    setConditions(w.conditions || "");
    // Actions are stored as a JSON array (e.g. [{type: 'Send reminder'}, {type: 'Wait 3 days'}, {type: 'Send follow-up'}])
    // Map them back to comma-separated text
    const actionText = w.actions.map((act: any) => act.type || act).join(", ");
    setActionInput(actionText);
    setErrorMsg("");
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    // Convert actions comma separated string to JSON structure
    const actionsArray = actionInput
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item) => ({ type: item }));

    try {
      if (editingWorkflow) {
        await updateWorkflowMutation.mutateAsync({
          id: editingWorkflow.id,
          data: { name, trigger, conditions, actions: actionsArray },
        });
      } else {
        await createWorkflowMutation.mutateAsync({
          name,
          trigger,
          conditions,
          actions: actionsArray,
          status: true,
        });
      }
      setIsModalOpen(false);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to save workflow");
    }
  };

  const handleToggleStatus = async (w: Workflow) => {
    try {
      await updateWorkflowMutation.mutateAsync({
        id: w.id,
        data: { status: !w.status },
      });
    } catch (err: any) {
      alert(err.message || "Failed to toggle status");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this workflow?")) {
      try {
        await deleteWorkflowMutation.mutateAsync(id);
      } catch (err: any) {
        alert(err.message || "Failed to delete workflow");
      }
    }
  };

  return (
    <div className="flex flex-col gap-8 text-left animate-fade-in select-none">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203]">
            Automation Workflows
          </h1>
          <p className="font-sans text-sm text-gray-500 mt-1">
            Build and monitor system triggers, actions, and conditional sequences.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 bg-[#D8524B] text-white hover:bg-[#c0433d] text-xs font-heading font-bold px-5 py-3 rounded-full shadow-md shadow-[#D8524B]/10 hover:shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          Create Workflow
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-gray-150 rounded-2xl p-4 sm:p-5 shadow-sm">
        <div className="relative w-full max-w-xs">
          <input
            type="text"
            placeholder="Search workflows..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#F8F8FF] border border-gray-200 pl-10 pr-4 py-2.5 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] transition-all"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>
      </div>

      {/* Workflows Grid / Empty State */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-8 h-8 rounded-full border-4 border-[#D8524B] border-t-transparent animate-spin" />
          <span className="text-sm font-semibold text-gray-500">Loading workflows...</span>
        </div>
      ) : workflows.length === 0 ? (
        <div className="bg-white border border-gray-150 rounded-3xl p-12 text-center shadow-sm">
          <span className="text-4xl block mb-3">⚡</span>
          <h3 className="font-heading font-bold text-lg text-[#010203]">No workflows established</h3>
          <p className="font-sans text-sm text-gray-500 mt-1 max-w-sm mx-auto">
            Design dynamic triggers and waiting states to automate customer outreach.
          </p>
          <button
            onClick={openCreateModal}
            className="mt-6 inline-flex items-center gap-2 bg-[#D8524B] text-white hover:bg-[#c0433d] text-xs font-heading font-bold px-6 py-3 rounded-full transition-all"
          >
            <Plus className="w-4 h-4" /> Create Workflow
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflows.map((w) => (
              <div key={w.id} className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-heading font-bold text-base text-[#010203] line-clamp-1">{w.name}</h3>
                    
                    {/* Status Toggle Button */}
                    <button
                      onClick={() => handleToggleStatus(w)}
                      className={`flex items-center gap-1 text-[10px] font-heading font-bold uppercase tracking-wider px-2.5 py-1 rounded-full transition-all border ${
                        w.status
                          ? "bg-emerald-50 border-emerald-100 text-emerald-700 hover:bg-emerald-100"
                          : "bg-gray-50 border-gray-200 text-gray-400 hover:bg-gray-100"
                      }`}
                    >
                      {w.status ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" /> Active
                        </>
                      ) : (
                        <>
                          <PowerOff className="w-3.5 h-3.5 text-gray-400" /> Disabled
                        </>
                      )}
                    </button>
                  </div>

                  {/* Workflow timeline representation */}
                  <div className="flex flex-col gap-2.5 mt-5">
                    {/* Trigger */}
                    <div className="flex gap-2.5 items-start">
                      <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-[10px] font-bold">T</div>
                      <div className="text-xs">
                        <span className="font-bold text-gray-500 block text-[9px] uppercase tracking-wider">Trigger</span>
                        <span className="text-[#010203] font-medium">{w.trigger}</span>
                      </div>
                    </div>

                    {/* Condition */}
                    {w.conditions && (
                      <div className="flex gap-2.5 items-start">
                        <div className="w-6 h-6 rounded-full bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center shrink-0 text-[10px] font-bold">C</div>
                        <div className="text-xs">
                          <span className="font-bold text-gray-500 block text-[9px] uppercase tracking-wider">Condition</span>
                          <span className="text-[#010203] font-medium">{w.conditions}</span>
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    {w.actions && w.actions.length > 0 && (
                      <div className="flex gap-2.5 items-start">
                        <div className="w-6 h-6 rounded-full bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center shrink-0 text-[10px] font-bold">A</div>
                        <div className="text-xs">
                          <span className="font-bold text-gray-500 block text-[9px] uppercase tracking-wider">Actions</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {w.actions.map((act: any, idx: number) => (
                              <span key={idx} className="bg-gray-100 border border-gray-200 text-gray-700 px-2 py-0.5 rounded text-[10px]">
                                {act.type || act}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-6">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-sans text-gray-400">Total Executions: {w.total_executions}</span>
                    <span className="text-[10px] font-sans text-gray-400">
                      Last Executed: {w.last_execution ? new Date(w.last_execution).toLocaleDateString() : "Never"}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(w)}
                      className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:text-[#D8524B] hover:bg-[#D8524B]/5 transition-colors"
                      title="Edit Workflow"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(w.id)}
                      className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete Workflow"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-4">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-heading font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-40 transition-colors"
              >
                Previous
              </button>
              <span className="text-xs font-sans text-gray-500">
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-heading font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-40 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* Create / Edit Workflow Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-150 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-6 top-6 text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="font-heading font-extrabold text-xl text-[#010203]">
              {editingWorkflow ? "Edit Automation Workflow" : "Create Automation Workflow"}
            </h2>
            <p className="font-sans text-xs text-gray-500 mt-1">
              Configure trigger actions and waiting periods.
            </p>

            <form onSubmit={handleSave} className="mt-6 flex flex-col gap-4">
              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-700 font-sans">
                  {errorMsg}
                </div>
              )}

              {/* Workflow Name */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Workflow Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. membership_expiration_warning"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-450 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B]"
                />
              </div>

              {/* Trigger */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Trigger Event
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Membership expires in 7 days"
                  value={trigger}
                  onChange={(e) => setTrigger(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-450 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B]"
                />
              </div>

              {/* Conditions */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Conditions
                </label>
                <input
                  type="text"
                  placeholder="e.g. Membership active"
                  value={conditions}
                  onChange={(e) => setConditions(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-450 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B]"
                />
              </div>

              {/* Actions List */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Action Steps (Comma Separated)
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. Send reminder, Wait 3 days, Send follow-up"
                  value={actionInput}
                  onChange={(e) => setActionInput(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-3 border border-gray-200 hover:bg-gray-50 text-xs font-heading font-bold text-gray-600 rounded-full transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createWorkflowMutation.isPending || updateWorkflowMutation.isPending}
                  className="px-6 py-3 bg-[#D8524B] hover:bg-[#c0433d] text-xs font-heading font-bold text-white rounded-full shadow-md shadow-[#D8524B]/10 transition-all disabled:opacity-50"
                >
                  {createWorkflowMutation.isPending || updateWorkflowMutation.isPending ? "Saving..." : "Save Workflow"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
