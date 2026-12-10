"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost } from "@/app/action/posts";
import { createPostSchima } from "@/validation/post";
import SelectTags from "./select-tags";

export default function CreatePostForm() {
  const queryClient = useQueryClient();

  const { mutate, isPending, isError, error, isSuccess, reset } = useMutation({
    mutationKey: ["create-posts"],

    mutationFn: async (formData) => {
      const title = formData.get("title");
      const body = formData.get("body");
      const tags = formData.get("tags")

      const { success, data, error } = createPostSchima.safeParse({
        title,
        body,
        tags: tags.split(",")
      });
         if (!success) {
        throw new Error("Validation failed!");
      }

      return await createPost(data); 
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    mutate(formData);
    e.currentTarget.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 shadow flex flex-col gap-2 *:p-2 *:shadow-sm *:rounded"
    >
      <input type="text" placeholder="title" name="title"  />
      <SelectTags />
      <textarea placeholder="body" name="body"  />

      {isSuccess && (
        <div className="text-white bg-green-400 p-2">
          <p>Post created successfully!</p>
        </div>
      )}

      {isError && (
        <div className="text-white bg-red-500 p-2">
          <p>{error.message}</p>
        </div>
      )}

      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-400"
        disabled={isPending}
      >
        {isPending ? "Creating..." : "Create"}
      </button>
    </form>
  );
}
