import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { useCancelRequest, useMyRequests } from "./queries";
import { RequestRow } from "./RequestRow";

export default function MyAssetsPage() {
  const { data, isPending, error, refetch } = useMyRequests();
  const cancel = useCancelRequest();
  if (isPending) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;

  return (
    <>
      <h1 className="page-title mb-5">My assets</h1>
      {data.length ? (
        <Card>
          <ul className="divide-y">
            {data.map((request) => (
              <RequestRow key={request._id} request={request}>
                {request.status === "pending" && (
                  <ConfirmDialog
                    trigger={
                      <Button variant="destructiveOutline" size="sm" disabled={cancel.isPending}>
                        Cancel request
                      </Button>
                    }
                    title={`Cancel your request for ${request.assetName}?`}
                    description="You can request it again later."
                    confirmLabel="Cancel request"
                    onConfirm={() =>
                      cancel.mutate(request._id, {
                        onSuccess: () => toast.success("Request cancelled"),
                        onError: (failure) => toast.error(failure.message),
                      })
                    }
                  />
                )}
              </RequestRow>
            ))}
          </ul>
        </Card>
      ) : (
        <EmptyState title="You have not requested anything yet">
          <Button asChild size="sm">
            <Link to="/assets">Browse assets</Link>
          </Button>
        </EmptyState>
      )}
    </>
  );
}
