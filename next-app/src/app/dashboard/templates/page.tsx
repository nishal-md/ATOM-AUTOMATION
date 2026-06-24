"use client";

import React, { useState } from "react";
import { useTemplates, useCreateTemplate, useUpdateTemplate, useDeleteTemplate, Template } from "@/lib/hooks/useTemplates";
import { Plus, Search, Filter, Edit3, Trash2, CheckCircle, Clock, AlertCircle, X } from "lucide-react";

export default function TemplatesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const limit = 6;

  const { data: listResponse, isLoading } = useTemplates({
    search,
    category,
    status,
    page,
    limit,
  });

  const createTemplateMutation = useCreateTemplate();
  const updateTemplateMutation = useUpdateTemplate();
  const deleteTemplateMutation = useDeleteTemplate();

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [name, setName] = useState("");
  const [tmplCategory, setTmplCategory] = useState("Membership Renewal");
  const [body, setBody] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const templates = listResponse?.data?.items || [];
  const total = listResponse?.data?.total || 0;
  const totalPages = Math.ceil(total / limit);

  const openCreateModal = () => {
    setEditingTemplate(null);
    setName("");
    setTmplCategory("Membership Renewal");
    setBody("");
    setErrorMsg("");
    setIsModalOpen(true);
  };

  const openEditModal = (t: Template) => {
    setEditingTemplate(t);
    setName(t.name);
    setTmplCategory(t.category);
    setBody(t.body);
    setErrorMsg("");
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      if (editingTemplate) {
        await updateTemplateMutation.mutateAsync({
          id: editingTemplate.id,
          data: { name, category: tmplCategory, body },
        });
      } else {
        await createTemplateMutation.mutateAsync({ name, category: tmplCategory, body });
      }
      setIsModalOpen(false);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to save template");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this template?")) {
      try {
        await deleteTemplateMutation.mutateAsync(id);
      } catch (err: any) {
        alert(err.message || "Failed to delete template");
      }
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Approved":
        return (
          <span className="flex items-center gap-1 bg-emerald-50 border border-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider">
            <CheckCircle className="w-3 h-3 text-emerald-600" />
            Approved
          </span>
        );
      case "Rejected":
        return (
          <span className="flex items-center gap-1 bg-red-50 border border-red-100 text-red-700 px-2 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider">
            <AlertCircle className="w-3 h-3 text-red-600" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 bg-amber-50 border border-amber-100 text-amber-700 px-2 py-0.5 rounded-full text-[10px] font-heading font-bold uppercase tracking-wider">
            <Clock className="w-3 h-3 text-amber-600" />
            Pending
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col gap-8 text-left animate-fade-in select-none">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#010203]">
            Message Templates
          </h1>
          <p className="font-sans text-sm text-gray-500 mt-1">
            Create and manage WhatsApp template layouts for your communication flows.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 bg-[#D8524B] text-white hover:bg-[#c0433d] text-xs font-heading font-bold px-5 py-3 rounded-full shadow-md shadow-[#D8524B]/10 hover:shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          Create Template
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-gray-150 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-xs">
          <input
            type="text"
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#F8F8FF] border border-gray-200 pl-10 pr-4 py-2.5 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] transition-all"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Category Filter */}
          <div className="flex items-center gap-1.5 w-full md:w-auto">
            <Filter className="w-4 h-4 text-gray-400 hidden md:block" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full md:w-auto bg-[#F8F8FF] border border-gray-200 px-3 py-2.5 rounded-xl text-xs font-heading font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30"
            >
              <option value="">All Categories</option>
              <option value="Membership Renewal">Membership Renewal</option>
              <option value="Appointment Reminder">Appointment Reminder</option>
              <option value="Booking Confirmation">Booking Confirmation</option>
              <option value="Customer Follow-Up">Customer Follow-Up</option>
              <option value="Promotional Campaign">Promotional Campaign</option>
              <option value="Custom">Custom</option>
            </select>
          </div>

          {/* Status Filter */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full md:w-auto bg-[#F8F8FF] border border-gray-200 px-3 py-2.5 rounded-xl text-xs font-heading font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30"
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Templates Grid / Empty State */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-8 h-8 rounded-full border-4 border-[#D8524B] border-t-transparent animate-spin" />
          <span className="text-sm font-semibold text-gray-500">Loading templates...</span>
        </div>
      ) : templates.length === 0 ? (
        <div className="bg-white border border-gray-150 rounded-3xl p-12 text-center shadow-sm">
          <span className="text-4xl block mb-3">📂</span>
          <h3 className="font-heading font-bold text-lg text-[#010203]">No templates found</h3>
          <p className="font-sans text-sm text-gray-500 mt-1 max-w-sm mx-auto">
            Get started by creating your first WhatsApp message template to trigger automations.
          </p>
          <button
            onClick={openCreateModal}
            className="mt-6 inline-flex items-center gap-2 bg-[#D8524B] text-white hover:bg-[#c0433d] text-xs font-heading font-bold px-6 py-3 rounded-full transition-all"
          >
            <Plus className="w-4 h-4" /> Create Template
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((t) => (
              <div key={t.id} className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-heading font-bold text-base text-[#010203] line-clamp-1">{t.name}</h3>
                    {getStatusBadge(t.status)}
                  </div>
                  <span className="text-[10px] font-heading font-bold tracking-wider uppercase text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded">
                    {t.category}
                  </span>
                  <div className="bg-[#F8F8FF] border border-gray-100 rounded-xl p-3.5 mt-4 text-xs font-sans text-gray-600 line-clamp-4 leading-relaxed whitespace-pre-wrap">
                    {t.body}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-5">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-sans text-gray-400">Usage: {t.usage_count}</span>
                    <span className="text-[10px] font-sans text-gray-400">
                      Updated: {new Date(t.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(t)}
                      className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:text-[#D8524B] hover:bg-[#D8524B]/5 transition-colors"
                      title="Edit Template"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(t.id)}
                      className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete Template"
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

      {/* Create / Edit Template Modal */}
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
              {editingTemplate ? "Edit Template" : "Create Template"}
            </h2>
            <p className="font-sans text-xs text-gray-500 mt-1">
              Construct message structures to match user communication parameters.
            </p>

            <form onSubmit={handleSave} className="mt-6 flex flex-col gap-4">
              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-700 font-sans">
                  {errorMsg}
                </div>
              )}

              {/* Template Name */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Template Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. renewal_reminder_7d"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-450 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B]"
                />
              </div>

              {/* Category */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Category
                </label>
                <select
                  value={tmplCategory}
                  onChange={(e) => setTmplCategory(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-3 py-3 rounded-xl text-sm font-sans text-[#010203] focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30"
                >
                  <option value="Membership Renewal">Membership Renewal</option>
                  <option value="Appointment Reminder">Appointment Reminder</option>
                  <option value="Booking Confirmation">Booking Confirmation</option>
                  <option value="Customer Follow-Up">Customer Follow-Up</option>
                  <option value="Promotional Campaign">Promotional Campaign</option>
                  <option value="Custom">Custom</option>
                </select>
              </div>

              {/* Body */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="font-sans font-semibold text-xs text-gray-700 tracking-wide uppercase">
                  Message Body
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Hello {{1}}, your membership expires on {{2}}."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full bg-[#F8F8FF] border border-gray-200 px-4 py-3 rounded-xl text-sm font-sans text-[#010203] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D8524B]/30 focus:border-[#D8524B] leading-relaxed resize-none"
                />
                <span className="text-[10px] font-sans text-gray-400 mt-1">
                  Use double curly braces (e.g. {"{{1}}, {{2}}"}) for dynamic template variables.
                </span>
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
                  disabled={createTemplateMutation.isPending || updateTemplateMutation.isPending}
                  className="px-6 py-3 bg-[#D8524B] hover:bg-[#c0433d] text-xs font-heading font-bold text-white rounded-full shadow-md shadow-[#D8524B]/10 transition-all disabled:opacity-50"
                >
                  {createTemplateMutation.isPending || updateTemplateMutation.isPending ? "Saving..." : "Save Template"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
