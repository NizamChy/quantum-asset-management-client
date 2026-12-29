import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { AssetInput } from "./schema";
import type { Asset } from "./types";

export const useAssets = () =>
  useQuery({
    queryKey: ["private", "assets"],
    queryFn: () => api<Asset[]>("/assets", { signedIn: true }),
  });

export const useAsset = (id: string) =>
  useQuery({
    queryKey: ["private", "assets", id],
    queryFn: () => api<Asset>(`/assets/${encodeURIComponent(id)}`, { signedIn: true }),
    // The edit form keeps its first values, so they must be fresh.
    gcTime: 0,
  });

const useRefresh = () => {
  const client = useQueryClient();
  return () =>
    Promise.all([
      client.invalidateQueries({ queryKey: ["private", "assets"], exact: true }),
      client.invalidateQueries({ queryKey: ["private", "requests"] }),
    ]);
};

export const useSaveAsset = (id?: string) => {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (body: AssetInput) =>
      api<Asset>(id ? `/assets/${id}` : "/assets", { method: id ? "PUT" : "POST", body, signedIn: true }),
    onSuccess: refresh,
  });
};

export const useDeleteAsset = () => {
  const refresh = useRefresh();
  return useMutation({
    mutationFn: (id: string) => api(`/assets/${id}`, { method: "DELETE", signedIn: true }),
    onSuccess: refresh,
  });
};
