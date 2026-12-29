import { expect, test } from "vitest";
import { registerSchema } from "./schema";

const valid = { name: "Rahim", email: "rahim@example.com", password: "Secret!" };

test("a complete form is accepted", () => {
  expect(registerSchema.safeParse(valid).success).toBe(true);
});

test.each(["Ab!", "secret!!", "Secret12"])("the weak password %s is refused", (password) => {
  expect(registerSchema.safeParse({ ...valid, password }).success).toBe(false);
});

test("a name of only spaces is refused", () => {
  expect(registerSchema.safeParse({ ...valid, name: "   " }).success).toBe(false);
});
