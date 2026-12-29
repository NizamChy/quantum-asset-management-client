import * as Dialog from "@radix-ui/react-alert-dialog";
import type { ReactNode } from "react";
import { Button } from "./button";

interface ConfirmDialogProps {
  trigger: ReactNode;
  title: string;
  description?: string;
  confirmLabel: string;
  onConfirm: () => void;
}

// Asked before anything that cannot be undone.
export const ConfirmDialog = ({
  trigger,
  title,
  description = "You won't be able to undo this.",
  confirmLabel,
  onConfirm,
}: ConfirmDialogProps) => (
  <Dialog.Root>
    <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 animate-in fade-in-0" />
      <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-card p-5 shadow-xl">
        <Dialog.Title className="text-lg font-bold">{title}</Dialog.Title>
        <Dialog.Description className="mt-2 text-muted-foreground">{description}</Dialog.Description>
        <div className="mt-5 flex justify-end gap-2">
          <Dialog.Cancel asChild>
            <Button variant="outline" size="sm">
              Cancel
            </Button>
          </Dialog.Cancel>
          <Dialog.Action asChild>
            <Button variant="destructive" size="sm" onClick={onConfirm}>
              {confirmLabel}
            </Button>
          </Dialog.Action>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);
