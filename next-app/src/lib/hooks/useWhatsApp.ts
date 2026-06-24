import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

export interface WhatsAppStatus {
  status: string;
  phone_number: string;
  waba_id: string;
  connected_at: string | null;
}

export const useWhatsApp = () => {
  return useQuery<WhatsAppStatus>({
    queryKey: ["whatsapp_status"],
    queryFn: async () => {
      const res = await api.get<{ success: boolean; data: WhatsAppStatus }>("/api/integrations/whatsapp/status");
      return res.data;
    },
    staleTime: 15000,
  });
};

export const useConnectWhatsApp = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { authorization_code: string }) =>
      api.post<WhatsAppStatus>("/api/integrations/whatsapp/connect", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["whatsapp_status"] });
    },
  });
};

export const useDisconnectWhatsApp = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () =>
      api.post<{ message: string }>("/api/integrations/whatsapp/disconnect"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["whatsapp_status"] });
    },
  });
};
