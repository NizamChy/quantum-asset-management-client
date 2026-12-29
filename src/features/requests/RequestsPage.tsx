import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState, LoadError, Spinner } from "@/components/ui/states";
import { useAllRequests, useAnswerRequest } from "./queries";
import { RequestRow } from "./RequestRow";
import type { AssetRequest } from "./types";

const VIEWS = [
  { label: "Waiting", empty: "No requests are waiting", has: (r: AssetRequest) => r.status === "pending" },
  { label: "In use", empty: "Nothing is handed out", has: (r: AssetRequest) => r.status === "approved" },
  {
    label: "Finished",
    empty: "No finished requests yet",
    has: (r: AssetRequest) => r.status === "rejected" || r.status === "returned",
  },
];

export default function RequestsPage() {
  const { data, isPending, error, refetch } = useAllRequests();
  const answer = useAnswerRequest();
  const [view, setView] = useState(VIEWS[0]);
  if (isPending) return <Spinner />;
  if (error) return <LoadError title={error.message} onRetry={() => refetch()} />;

  const shown = data.filter(view.has);
  const send = (id: string, status: "approved" | "rejected" | "returned") =>
    answer.mutate(
      { id, status },
      {
        onSuccess: () => toast.success(`Request ${status}`),
        onError: (failure) => toast.error(failure.message),
      },
    );

  return (
    <>
      <h1 className="page-title mb-5">Requests</h1>
      <div role="group" aria-label="Show requests" className="mb-5 flex flex-wrap gap-2">
        {VIEWS.map((option) => (
          <Button
            key={option.label}
            size="sm"
            variant={option === view ? "default" : "outline"}
            aria-pressed={option === view}
            onClick={() => setView(option)}
          >
            {option.label} ({data.filter(option.has).length})
          </Button>
        ))}
      </div>
      {shown.length ? (
        <Card>
          <ul className="divide-y">
            {shown.map((request) => (
              <RequestRow key={request._id} request={request} showPerson>
                {request.status === "pending" && (
                  <>
                    <Button
                      size="sm"
                      disabled={answer.isPending}
                      onClick={() => send(request._id, "approved")}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={answer.isPending}
                      onClick={() => send(request._id, "rejected")}
                    >
                      Reject
                    </Button>
                  </>
                )}
                {request.status === "approved" && request.assetType === "Returnable" && (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={answer.isPending}
                    onClick={() => send(request._id, "returned")}
                  >
                    Mark returned
                  </Button>
                )}
              </RequestRow>
            ))}
          </ul>
        </Card>
      ) : (
        <EmptyState title={view.empty} />
      )}
    </>
  );
}
