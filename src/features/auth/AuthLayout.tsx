import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

export const AuthLayout = ({ title, children }: { title: string; children: ReactNode }) => (
  <Card className="mx-auto my-4 w-full max-w-sm p-6 md:my-10">
    <h1 className="mb-4 text-center text-2xl font-bold">{title}</h1>
    {children}
  </Card>
);
