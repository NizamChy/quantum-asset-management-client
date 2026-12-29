import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useCreateRequest } from "@/features/requests/queries";
import { formatDate } from "@/lib/formatDate";
import { cn } from "@/lib/utils";
import { AssetImage } from "./AssetImage";
import { useDeleteAsset } from "./queries";
import type { Asset } from "./types";

interface AssetCardProps {
  asset: Asset;
  isAdmin: boolean;
  requested: boolean;
}

export const AssetCard = ({ asset, isAdmin, requested }: AssetCardProps) => {
  const { _id, name, image, quantity, available, type, date } = asset;
  const request = useCreateRequest();
  const remove = useDeleteAsset();
  const onError = (error: Error) => toast.error(error.message);

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <AssetImage src={image} className="h-48 w-full" />
      <div className="flex flex-1 flex-col gap-3 border-t p-4">
        <div>
          <h2 className="text-lg font-bold">{name}</h2>
          <p className="text-sm text-muted-foreground">
            {type}, added {formatDate(date)}
          </p>
        </div>
        <p className={cn("font-semibold", !available && "text-destructive")}>
          {available ? `${available} of ${quantity} available` : "None available"}
        </p>
        <div className="mt-auto flex flex-wrap gap-2">
          <Button
            size="sm"
            disabled={!available || requested || request.isPending}
            aria-label={requested ? `${name} is requested` : `Request ${name}`}
            onClick={() =>
              request.mutate(_id, { onSuccess: () => toast.success(`${name} requested`), onError })
            }
          >
            {requested ? "Requested" : "Request"}
          </Button>
          {isAdmin && (
            <>
              <Button asChild variant="outline" size="sm">
                <Link to={`/updateasset/${_id}`} aria-label={`Edit ${name}`}>
                  <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
                </Link>
              </Button>
              <ConfirmDialog
                trigger={
                  <Button
                    variant="destructiveOutline"
                    size="sm"
                    disabled={remove.isPending}
                    aria-label={`Delete ${name}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
                  </Button>
                }
                title={`Delete ${name}?`}
                description="Waiting requests for it are deleted too. You won't be able to undo this."
                confirmLabel="Delete"
                onConfirm={() =>
                  remove.mutate(_id, { onSuccess: () => toast.success("Asset deleted"), onError })
                }
              />
            </>
          )}
        </div>
      </div>
    </Card>
  );
};
