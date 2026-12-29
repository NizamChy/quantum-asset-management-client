import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { updateProfile } from "firebase/auth";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { authMessage } from "./authErrors";
import { AuthLayout } from "./AuthLayout";
import { GoogleButton } from "./GoogleButton";
import { registerSchema, type RegisterValues } from "./schema";
import { useAuth } from "./useAuth";

export default function SignUpPage() {
  const { createUser, refreshUser } = useAuth();
  const client = useQueryClient();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  const submit = handleSubmit(async ({ name, email, password }) => {
    try {
      const { user } = await createUser(email, password);
      // The account works without a name, so a failure here is not worth stopping for.
      await updateProfile(user, { displayName: name })
        // The server reads the name from the token, so it needs a new one.
        .then(() => user.getIdToken(true))
        .then(() => client.invalidateQueries({ queryKey: ["private", "me"] }))
        .catch(console.error);
      refreshUser();
      toast.success("Account created");
      navigate(location.state || "/");
    } catch (error) {
      console.error(error);
      toast.error(authMessage(error));
    }
  });

  return (
    <AuthLayout title="Create an account">
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <Field label="Name" error={errors.name?.message}>
          {(field) => <Input {...field} {...register("name")} autoComplete="name" maxLength={60} />}
        </Field>
        <Field label="Email" error={errors.email?.message}>
          {(field) => <Input {...field} {...register("email")} type="email" autoComplete="email" />}
        </Field>
        <Field
          label="Password"
          error={errors.password?.message}
          hint="At least 6 characters, with a capital letter and a symbol."
        >
          {(field) => (
            <Input {...field} {...register("password")} type="password" autoComplete="new-password" />
          )}
        </Field>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Sign up"}
        </Button>
        <GoogleButton />
      </form>
      <p className="mt-4 text-center text-sm">
        Already have an account?{" "}
        <Link to="/signin" state={location.state} className="font-semibold text-primary underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
