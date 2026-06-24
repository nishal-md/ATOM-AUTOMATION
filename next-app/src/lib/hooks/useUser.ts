import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

export interface GymProfile {
  id: string;
  gym_name: string;
  owner_name: string;
  phone: string;
}

export const useUser = () => {
  return useQuery<GymProfile>({
    queryKey: ["user_profile"],
    queryFn: async () => {
      const res = await api.get<{ success: boolean; data: GymProfile }>("/api/user");
      return res.data;
    },
    staleTime: 30000,
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<GymProfile>) => api.put<GymProfile>("/api/user", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user_profile"] });
    },
  });
};
