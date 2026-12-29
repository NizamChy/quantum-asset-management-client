import type { ReactNode } from "react";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { PrivateRoute } from "@/features/auth/PrivateRoute";
import { useMe } from "./queries";

const AdminOnly = ({ children }: { children: ReactNode }) => {
  const { data, isPending, error, refetch } = useMe();
  if (isPending) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;
  if (!data.isAdmin) return <EmptyState title="Admins only">This page is for HR and admins.</EmptyState>;
  return children;
};

// Hides the page only; the server makes its own check on every change.
export const AdminRoute = ({ children }: { children: ReactNode }) => (
  <PrivateRoute>
    <AdminOnly>{children}</AdminOnly>
  </PrivateRoute>
);
