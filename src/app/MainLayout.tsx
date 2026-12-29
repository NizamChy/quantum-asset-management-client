import { Outlet, ScrollRestoration, useNavigation } from "react-router-dom";
import { Toaster } from "sonner";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const MainLayout = () => {
  const navigation = useNavigation();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      {navigation.state === "loading" && (
        <div
          role="progressbar"
          aria-label="Loading page"
          className="fixed inset-x-0 top-0 z-30 h-1 animate-pulse bg-primary"
        />
      )}
      <main className="mx-auto w-full max-w-screen-xl flex-1 px-4 py-6">
        <Outlet />
      </main>
      <Footer />
      {/* One for the whole app, so a message survives moving to another page. */}
      <Toaster position="bottom-right" richColors />
      <ScrollRestoration />
    </div>
  );
};
