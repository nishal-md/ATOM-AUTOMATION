import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

export interface AutomationStatus {
  configured: boolean;
  membership_reminder_enabled: boolean;
  rag_bot_enabled: boolean;
  last_activation_status: string | null;
  last_activation_at: string | null;
}

export const useAutomations = () => {
  return useQuery<AutomationStatus>({
    queryKey: ["automations_status"],
    queryFn: () => api.get("/api/automations"),
    staleTime: 15000,
  });
};

export const useActivateAutomation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api.post<AutomationStatus>("/api/automations"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["automations_status"] });
    },
  });
};
