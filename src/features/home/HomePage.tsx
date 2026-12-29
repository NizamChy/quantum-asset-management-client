import { ClipboardCheck, PackageSearch, Undo2 } from "lucide-react";
import { Link } from "react-router-dom";
import employeeImage from "@/assets/banner2.webp";
import adminImage from "@/assets/banner1.webp";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/features/auth/useAuth";

const STEPS = [
  {
    icon: PackageSearch,
    title: "Find and request",
    text: "Employees browse laptops, chairs and office supplies, see what is in stock and ask for what they need.",
  },
  {
    icon: ClipboardCheck,
    title: "Approve",
    text: "HR answers each request in one list. Stock goes down as soon as an asset is handed out.",
  },
  {
    icon: Undo2,
    title: "Return",
    text: "Returnable assets go back into stock when HR marks them returned. Non-returnable ones stay with the employee.",
  },
];

const PACKAGES = [
  { members: 5, price: 5 },
  { members: 10, price: 8 },
  { members: 20, price: 15 },
];

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-14 pb-6">
      <section className="grid items-center gap-8 pt-4 md:grid-cols-2 md:pt-10">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Know who has every company asset
          </h1>
          <p className="mt-4 max-w-prose text-lg text-muted-foreground">
            Employees request what they need, HR approves it, and the stock count stays right.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link to={user ? "/assets" : "/signup"}>{user ? "Browse assets" : "Create an account"}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to={user ? "/myassets" : "/signin"}>{user ? "My assets" : "Sign in"}</Link>
            </Button>
          </div>
        </div>
        <img
          src={employeeImage}
          alt=""
          width={1000}
          height={608}
          className="aspect-[5/3] w-full rounded-xl object-cover"
        />
      </section>

      <section aria-labelledby="how">
        <h2 id="how" className="page-title mb-5">
          How it works
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Card className="h-full p-5">
                <Icon className="h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="mt-1 text-muted-foreground">{text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="packages" className="grid items-center gap-8 md:grid-cols-2">
        <img
          src={adminImage}
          alt=""
          loading="lazy"
          width={1000}
          height={595}
          className="aspect-[5/3] w-full rounded-xl object-cover"
        />
        <div>
          <h2 id="packages" className="page-title">
            Packages
          </h2>
          <ul className="mt-4 divide-y rounded-xl border bg-card">
            {PACKAGES.map(({ members, price }) => (
              <li key={members} className="flex items-baseline justify-between px-5 py-4">
                <span className="font-semibold">Up to {members} employees</span>
                <span>
                  <strong className="text-xl">${price}</strong>
                  <span className="text-muted-foreground"> per month</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-muted-foreground">
            To choose a package,{" "}
            <a href="mailto:nizam.chy.cs@gmail.com" className="font-semibold text-primary underline">
              send us an email
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
