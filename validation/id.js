import { string } from "zod";

export const positiveIdSchema = string()
  .trim()
  .regex(/^[1-9]\d*$/, "Select a valid ID.")
  .transform((value) => Number(value))
  .refine((value) => Number.isSafeInteger(value) && value > 0, {
    message: "Select a valid ID.",
  });
