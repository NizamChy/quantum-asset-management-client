import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { LoadError, Spinner } from "@/components/ui/states";
import { useAuth } from "@/features/auth/useAuth";
import { useDeleteUser, useSetRole, useUsers, type UserRecord } from "./queries";

const UserActions = ({ user }: { user: UserRecord }) => {
  const setRole = useSetRole();
  const remove = useDeleteUser();
  const name = user.name || user.email;
  const promote = user.role === "employee";
  const onError = (error: Error) => toast.error(error.message);

  return (
    <div className="flex flex-wrap gap-2">
      <ConfirmDialog
        trigger={
          <Button variant="outline" size="sm" disabled={setRole.isPending}>
            {promote ? "Make admin" : "Make employee"}
          </Button>
        }
        title={promote ? `Make ${name} an admin?` : `Make ${name} an employee?`}
        description={
          promote
            ? "They will be able to change assets, answer requests and manage other users."
            : "They will no longer be able to manage assets, requests or users."
        }
        confirmLabel={promote ? "Make admin" : "Make employee"}
        onConfirm={() =>
          setRole.mutate(
            { id: user._id, role: promote ? "admin" : "employee" },
            {
              onSuccess: () => toast.success(`${name} is now an ${promote ? "admin" : "employee"}`),
              onError,
            },
          )
        }
      />
      <ConfirmDialog
        trigger={
          <Button variant="destructiveOutline" size="sm" disabled={remove.isPending}>
            Remove
          </Button>
        }
        title={`Remove ${name}?`}
        description="They leave this list and lose any admin role. If they sign in again, they come back as an employee."
        confirmLabel="Remove"
        onConfirm={() =>
          remove.mutate(user._id, { onSuccess: () => toast.success(`${name} removed`), onError })
        }
      />
    </div>
  );
};

export default function UsersPage() {
  const { user: me } = useAuth();
  const { data, isPending, error, refetch } = useUsers();
  if (isPending) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;

  return (
    <>
      <h1 className="page-title mb-5">Employees ({data.length})</h1>
      <Card>
        <ul className="divide-y">
          {data.map((user) => (
            <li key={user._id} className="flex flex-wrap items-center gap-3 p-4">
              <div className="min-w-0 flex-1 basis-56">
                <h2 className="font-bold">
                  {user.name || "No name"}
                  {user.role === "admin" && (
                    <span className="ml-2 rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground">
                      Admin
                    </span>
                  )}
                </h2>
                <p className="break-words text-sm text-muted-foreground">{user.email}</p>
              </div>
              {!user.locked && user.email !== me?.email && <UserActions user={user} />}
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
