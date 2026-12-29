import type { ReactNode } from "react";
import { AssetImage } from "@/features/assets/AssetImage";
import { formatDate } from "@/lib/formatDate";
import { StatusBadge } from "./StatusBadge";
import type { AssetRequest } from "./types";

interface RequestRowProps {
  request: AssetRequest;
  showPerson?: boolean;
  children?: ReactNode;
}

export const RequestRow = ({ request, showPerson, children }: RequestRowProps) => (
  <li className="flex flex-wrap items-center gap-4 p-4">
    <AssetImage src={request.assetImage} className="h-16 w-16 shrink-0 rounded-lg border" />
    <div className="min-w-0 flex-1 basis-48">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-bold">{request.assetName}</h2>
        <StatusBadge status={request.status} />
      </div>
      {showPerson && (
        <p className="break-words text-sm">
          {request.name}
          {request.name !== request.email && (
            <span className="text-muted-foreground"> ({request.email})</span>
          )}
        </p>
      )}
      <p className="text-sm text-muted-foreground">
        {request.assetType}, requested {formatDate(request.requestedAt)}
        {request.returnedAt && `, returned ${formatDate(request.returnedAt)}`}
      </p>
    </div>
    {children && <div className="flex gap-2">{children}</div>}
  </li>
);
