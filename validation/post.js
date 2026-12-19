import { array, object, string } from "zod";

export const createPostSchima = object({
  title: string().trim().min(1).max(125),
  body: string().trim().min(1).max(200),
  tags: array(string().regex(/^[1-9]\d*$/))
    .min(1)
    .transform((tags) => tags.map(Number)),
});
