import { object, string } from "zod";

export const contactMessageSchema = object({
  fullName: string().trim().min(2).max(120),
  message: string().trim().min(5).max(2000),
});
