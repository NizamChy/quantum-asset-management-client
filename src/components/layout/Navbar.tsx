import { CircleUserRound, Menu } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/features/auth/useAuth";
import { useMe } from "@/features/users/queries";
import { cn } from "@/lib/utils";

const HOME = { to: "/", label: "Home" };
const EMPLOYEE_LINKS = [
  { to: "/assets", label: "Assets" },
  { to: "/myassets", label: "My assets" },
];
const ADMIN_LINKS = [
  { to: "/requests", label: "Requests" },
  { to: "/addasset", label: "Add asset" },
  { to: "/users", label: "Employees" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn("block w-full rounded-lg px-3 py-2 font-medium hover:bg-muted", isActive && "bg-muted text-primary");

export const Navbar = () => {
  const { user, loading, logOut } = useAuth();
  const { data: me } = useMe();
  const links = [HOME, ...(user ? EMPLOYEE_LINKS : []), ...(user && me?.isAdmin ? ADMIN_LINKS : [])];

  return (
    <header className="sticky top-0 z-20 border-b bg-card">
      <nav aria-label="Main" className="mx-auto flex max-w-screen-xl items-center gap-2 px-4 py-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu className="h-6 w-6" aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {links.map(({ to, label }) => (
              <DropdownMenuItem key={to} asChild className="p-0">
                <NavLink to={to} end={to === "/"} className={linkClass}>
                  {label}
                </NavLink>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Link to="/" className="flex min-w-0 items-center gap-2 py-1 font-bold">
          <img className="h-7 w-7" src="/asset.svg" alt="" />
          <span className="truncate">
            Quantum<span className="hidden sm:inline"> Asset Management</span>
          </span>
        </Link>

        <ul className="ml-4 hidden gap-1 lg:flex">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end={to === "/"} className={linkClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          {!user && !loading && (
            <>
              <Button asChild size="sm">
                <Link to="/signin">Sign in</Link>
              </Button>
              <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
                <Link to="/signup">Sign up</Link>
              </Button>
            </>
          )}
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Account menu">
                  <CircleUserRound className="h-6 w-6" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <div className="px-3 py-1">
                  <p className="truncate font-semibold">{user.displayName}</p>
                  <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive" onSelect={() => logOut().catch(console.error)}>
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </nav>
    </header>
  );
};
