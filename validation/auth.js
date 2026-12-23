import { object, string } from "zod";

const phoneNumberSchema = string()
  .trim()
  .regex(/^\+?\d{10,15}$/, "Enter a valid mobile number (10 to 15 digits).");

export const signUpSchema = object({
  phoneNumber: phoneNumberSchema,
  password: string()
    .min(8, "Password must be at least 8 characters.")
    .max(72, "Password must be at most 72 characters."),
});

export const signInSchema = object({
  phoneNumber: phoneNumberSchema,
  password: string()
    .min(1, "Enter your password.")
    .max(72, "Password must be at most 72 characters."),
});
