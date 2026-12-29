import { Package } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Pictures are links to other sites, which sometimes disappear.
export const AssetImage = ({ src, className }: { src: string; className?: string }) => {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={cn("flex items-center justify-center bg-muted text-muted-foreground", className)}>
      <Package className="h-1/3 w-1/3" aria-hidden="true" />
    </div>
  ) : (
    <img
      src={src}
      alt=""
      loading="lazy"
      className={cn("bg-white object-contain", className)}
      onError={() => setFailed(true)}
    />
  );
};
