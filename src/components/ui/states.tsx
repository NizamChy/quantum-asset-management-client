import { LoaderCircle } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./button";
import { Card } from "./card";

export const Spinner = ({ label = "Loading" }: { label?: string }) => (
  <div className="flex justify-center py-16" role="status" aria-label={label}>
    <LoaderCircle className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
  </div>
);

export const EmptyState = ({ title, children }: { title: string; children?: ReactNode }) => (
  <Card className="mx-auto my-8 max-w-md p-8 text-center">
    <p className="text-lg font-semibold">{title}</p>
    {children && <div className="mt-3 text-muted-foreground">{children}</div>}
  </Card>
);

export const LoadError = ({ title, onRetry }: { title: string; onRetry: () => void }) => (
  <EmptyState title={title}>
    <Button variant="outline" size="sm" onClick={onRetry}>
      Try again
    </Button>
  </EmptyState>
);
