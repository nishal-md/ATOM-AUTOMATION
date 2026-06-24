import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

export interface WorkflowExecution {
  id: string;
  gym_id: string;
  workflow_id: string | null;
  workflow_name: string;
  trigger_time: string;
  recipient: string;
  execution_status: string;
  delivery_status: string | null;
  error_message: string | null;
  completion_time: string | null;
  created_at: string;
  updated_at: string;
}

export interface ExecutionsListResponse {
  data: {
    items: WorkflowExecution[];
    total: number;
    page: number;
    limit: number;
  };
  message: string;
}

export const useExecutions = (params: { search?: string; status?: string; workflow_id?: string; start_date?: string; end_date?: string; page?: number; limit?: number }) => {
  const queryParams = new URLSearchParams();
  if (params.search) queryParams.set("search", params.search);
  if (params.status) queryParams.set("status", params.status);
  if (params.workflow_id) queryParams.set("workflow_id", params.workflow_id);
  if (params.start_date) queryParams.set("start_date", params.start_date);
  if (params.end_date) queryParams.set("end_date", params.end_date);
  if (params.page) queryParams.set("page", params.page.toString());
  if (params.limit) queryParams.set("limit", params.limit.toString());

  return useQuery<ExecutionsListResponse>({
    queryKey: ["executions", params],
    queryFn: () => api.get(`/api/executions?${queryParams.toString()}`),
    staleTime: 10000,
  });
};
