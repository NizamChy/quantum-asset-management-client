import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const NotFound = () => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
    <p className="text-7xl font-extrabold text-muted-foreground" aria-hidden="true">
      404
    </p>
    <h1 className="text-2xl font-bold md:text-4xl">Oops! Page not found.</h1>
    <Button asChild>
      <Link to="/">Go Home</Link>
    </Button>
  </div>
);
