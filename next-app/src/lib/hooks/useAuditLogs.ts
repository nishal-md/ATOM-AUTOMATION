import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

export interface AuditLog {
  id: string;
  user_id: string;
  gym_id: string | null;
  action: string;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface AuditLogsListResponse {
  data: {
    items: AuditLog[];
    total: number;
    page: number;
    limit: number;
  };
  message: string;
}

export const useAuditLogs = (params: { action?: string; page?: number; limit?: number } = {}) => {
  const queryParams = new URLSearchParams();
  if (params.action) queryParams.set("action", params.action);
  if (params.page) queryParams.set("page", params.page.toString());
  if (params.limit) queryParams.set("limit", params.limit.toString());

  return useQuery<AuditLogsListResponse>({
    queryKey: ["audit_logs", params],
    queryFn: () => api.get(`/api/audit-logs?${queryParams.toString()}`),
    staleTime: 10000,
  });
};
