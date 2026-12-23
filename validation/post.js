import { array, object, string } from "zod";
import { positiveIdSchema } from "./id";

const postTitleSchema = string().trim().min(1).max(125);
const postBodySchema = string().trim().min(1).max(200);

export const createPostSchema = object({
  title: postTitleSchema,
  body: postBodySchema,
  tags: array(positiveIdSchema)
    .min(1)
    .transform((tags) => [...new Set(tags)]),
});

export const updatePostSchema = object({
  id: positiveIdSchema,
  title: postTitleSchema,
  body: postBodySchema,
});
