import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/useAuth";
import { api } from "@/lib/api";

export type Role = "admin" | "employee";

export interface UserRecord {
  _id: string;
  name: string;
  email: string;
  role: Role;
  // Set on the server, so it cannot be changed here.
  locked: boolean;
}

export const useMe = () => {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["private", "me", user?.uid],
    queryFn: () => api<{ email: string; isAdmin: boolean }>("/me", { signedIn: true }),
    enabled: Boolean(user),
    staleTime: Infinity,
  });
};

export const useUsers = () =>
  useQuery({
    queryKey: ["private", "users"],
    queryFn: () => api<UserRecord[]>("/users", { signedIn: true }),
  });

const useUserMutation = <T>(mutationFn: (input: T) => Promise<unknown>) => {
  const client = useQueryClient();
  return useMutation({
    mutationFn,
    onSettled: () => client.invalidateQueries({ queryKey: ["private", "users"] }),
  });
};

export const useSetRole = () =>
  useUserMutation(({ id, role }: { id: string; role: Role }) =>
    api(`/users/${id}/role`, { method: "PATCH", body: { role }, signedIn: true }),
  );

export const useDeleteUser = () =>
  useUserMutation((id: string) => api(`/users/${id}`, { method: "DELETE", signedIn: true }));
