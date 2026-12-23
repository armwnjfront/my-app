import { object, string } from "zod";

export const createTagSchema = object({
  name: string().trim().min(1).max(50),
});
