import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

export interface Workflow {
  id: string;
  gym_id: string;
  name: string;
  trigger: string;
  conditions: string | null;
  actions: any[];
  status: boolean;
  last_execution: string | null;
  total_executions: number;
  created_at: string;
  updated_at: string;
}

export interface WorkflowsListResponse {
  data: {
    items: Workflow[];
    total: number;
    page: number;
    limit: number;
  };
  message: string;
}

export const useWorkflows = (params: { search?: string; page?: number; limit?: number } = {}) => {
  const queryParams = new URLSearchParams();
  if (params.search) queryParams.set("search", params.search);
  if (params.page) queryParams.set("page", params.page.toString());
  if (params.limit) queryParams.set("limit", params.limit.toString());

  return useQuery<WorkflowsListResponse>({
    queryKey: ["workflows", params],
    queryFn: () => api.get(`/api/workflows?${queryParams.toString()}`),
    staleTime: 10000,
  });
};

export const useCreateWorkflow = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { name: string; trigger: string; conditions?: string; actions: any[]; status?: boolean }) =>
      api.post<any>("/api/workflows", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workflows"] });
    },
  });
};

export const useUpdateWorkflow = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { id: string; data: Partial<Workflow> }) =>
      api.put<any>(`/api/workflows/${payload.id}`, payload.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workflows"] });
    },
  });
};

export const useDeleteWorkflow = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete<any>(`/api/workflows/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workflows"] });
    },
  });
};
