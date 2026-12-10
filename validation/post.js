import { array, object, string } from "zod";

export const createPostSchima = object({
  title: string().max(125).nonempty(),
  body: string().max(200).nonempty(),
  tags: array(string())
    .min(1)
    .transform((tags) => {
      return tags.map((t) => Number(t));
    }),
});
