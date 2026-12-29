import { z } from "zod";

const email = z.string().trim().min(1, "Type your email.").pipe(z.email("That email address is not valid."));

export const loginSchema = z.object({ email, password: z.string().min(1, "Type your password.") });

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Type your name.").max(60, "Use 60 characters or fewer."),
  email,
  password: z
    .string()
    .min(6, "At least 6 characters.")
    .regex(/[A-Z]/, "Add at least one capital letter.")
    .regex(/[!@#$%^&*()_+{}[\]:;<>,.?~\\/-]/, "Add at least one special character."),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
