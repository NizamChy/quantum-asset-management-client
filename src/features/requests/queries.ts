import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { AssetRequest, RequestStatus } from "./types";

export const useMyRequests = () =>
  useQuery({
    queryKey: ["private", "requests", "mine"],
    queryFn: () => api<AssetRequest[]>("/requests/mine", { signedIn: true }),
  });

export const useAllRequests = () =>
  useQuery({
    queryKey: ["private", "requests", "all"],
    queryFn: () => api<AssetRequest[]>("/requests", { signedIn: true }),
  });

// Requests change how many of an asset are available. A refused change usually means
// that someone else was faster, so the lists are refreshed after errors as well.
const useRequestMutation = <T>(mutationFn: (input: T) => Promise<unknown>) => {
  const client = useQueryClient();
  return useMutation({
    mutationFn,
    onSettled: () =>
      Promise.all([
        client.invalidateQueries({ queryKey: ["private", "requests"] }),
        client.invalidateQueries({ queryKey: ["private", "assets"] }),
      ]),
  });
};

export const useCreateRequest = () =>
  useRequestMutation((assetId: string) =>
    api("/requests", { method: "POST", body: { assetId }, signedIn: true }),
  );

export const useCancelRequest = () =>
  useRequestMutation((id: string) => api(`/requests/${id}`, { method: "DELETE", signedIn: true }));

export const useAnswerRequest = () =>
  useRequestMutation(({ id, status }: { id: string; status: Exclude<RequestStatus, "pending"> }) =>
    api(`/requests/${id}`, { method: "PATCH", body: { status }, signedIn: true }),
  );
