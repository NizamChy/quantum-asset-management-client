import { zodResolver } from "@hookform/resolvers/zod";
import { sendPasswordResetEmail } from "firebase/auth";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { auth } from "@/lib/firebase";
import { authMessage } from "./authErrors";
import { AuthLayout } from "./AuthLayout";
import { GoogleButton } from "./GoogleButton";
import { loginSchema, type LoginValues } from "./schema";
import { useAuth } from "./useAuth";

export default function SignInPage() {
  const { signIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const submit = handleSubmit(async ({ email, password }) => {
    try {
      await signIn(email, password);
      toast.success("Sign-in successful");
      navigate(location.state || "/");
    } catch (error) {
      console.error(error);
      toast.error(authMessage(error));
    }
  });

  const resetPassword = () => {
    const email = getValues("email")?.trim();
    if (!email) {
      toast.error("Type your email first.");
      return;
    }
    sendPasswordResetEmail(auth, email)
      .then(() => toast.success("If that account exists, a reset link is on its way."))
      .catch(() => toast.error("Could not send the reset email."));
  };

  return (
    <AuthLayout title="Sign in">
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <Field label="Email" error={errors.email?.message}>
          {(field) => (
            <Input
              {...field}
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          )}
        </Field>
        <Field label="Password" error={errors.password?.message}>
          {(field) => (
            <Input
              {...field}
              {...register("password")}
              type="password"
              autoComplete="current-password"
              placeholder="Your password"
            />
          )}
        </Field>
        <Button variant="link" onClick={resetPassword} className="-mt-2 h-auto self-start px-0 font-normal">
          Forgot password?
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
        <GoogleButton />
      </form>
      <p className="mt-4 text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link to="/signup" state={location.state} className="font-semibold text-primary underline">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  );
}
