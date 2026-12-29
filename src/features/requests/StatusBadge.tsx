import { cn } from "@/lib/utils";
import type { RequestStatus } from "./types";

const STATUS: Record<RequestStatus, { label: string; className: string }> = {
  pending: { label: "Waiting", className: "bg-amber-100 text-amber-900" },
  approved: { label: "Approved", className: "bg-emerald-100 text-emerald-900" },
  rejected: { label: "Rejected", className: "bg-red-100 text-red-900" },
  returned: { label: "Returned", className: "bg-muted text-foreground" },
};

export const StatusBadge = ({ status }: { status: RequestStatus }) => (
  <span className={cn("shrink-0 rounded-md px-2 py-1 text-xs font-semibold", STATUS[status].className)}>
    {STATUS[status].label}
  </span>
);
