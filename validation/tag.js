import { object, string } from "zod";

export const createTagSchema = object({
    name: string().min(1),
})