import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";
import { NotFound } from "@/components/layout/NotFound";
import { Button } from "@/components/ui/button";

export const ErrorPage = () => {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;

  console.error(error);
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-xl font-bold md:text-3xl">
        We could not load this page. Please try again in a moment.
      </h1>
      <div className="flex gap-3">
        <Button variant="outline" onClick={() => window.location.reload()}>
          Try again
        </Button>
        <Button asChild>
          <Link to="/">Go Home</Link>
        </Button>
      </div>
    </div>
  );
};
