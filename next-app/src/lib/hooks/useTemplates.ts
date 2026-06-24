import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

export interface Template {
  id: string;
  gym_id: string;
  name: string;
  category: string;
  body: string;
  status: string;
  usage_count: number;
  created_at: string;
  updated_at: string;
}

export interface TemplatesListResponse {
  data: {
    items: Template[];
    total: number;
    page: number;
    limit: number;
  };
  message: string;
}

export const useTemplates = (params: { search?: string; category?: string; status?: string; page?: number; limit?: number }) => {
  const queryParams = new URLSearchParams();
  if (params.search) queryParams.set("search", params.search);
  if (params.category) queryParams.set("category", params.category);
  if (params.status) queryParams.set("status", params.status);
  if (params.page) queryParams.set("page", params.page.toString());
  if (params.limit) queryParams.set("limit", params.limit.toString());

  return useQuery<TemplatesListResponse>({
    queryKey: ["templates", params],
    queryFn: () => api.get(`/api/templates?${queryParams.toString()}`),
    staleTime: 10000,
  });
};

export const useCreateTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { name: string; category: string; body: string }) =>
      api.post<any>("/api/templates", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["templates"] });
    },
  });
};

export const useUpdateTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { id: string; data: Partial<Template> }) =>
      api.put<any>(`/api/templates/${payload.id}`, payload.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["templates"] });
    },
  });
};

export const useDeleteTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete<any>(`/api/templates/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["templates"] });
    },
  });
};
