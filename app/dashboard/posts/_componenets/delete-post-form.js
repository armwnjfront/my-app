"use client";

import { deletePost } from "@/app/action/posts";
import SelectPost from "./select-post";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function DeletePostForm() {
  const queryClient = useQueryClient();

  const { mutate, isPending, isError, error, isSuccess, data } = useMutation({
    mutationKey: ["delete-posts"],
    mutationFn: async (formData) => {
      const result = await deletePost(formData);
      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  function handleSubmit(event) {
    event.preventDefault();
    mutate(new FormData(event.currentTarget));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="form-card"
    >
      <div>
        <h2 className="form-card__heading">Delete a post</h2>
        <p className="form-card__description">
          Remove one of your posts from the community.
        </p>
      </div>
      <SelectPost />
      {isError && (
        <p className="status-error" role="alert">
          {error.message}
        </p>
      )}
      {isSuccess && (
        <p className="status-success" role="status">
          {data.message}
        </p>
      )}
      <button
        type="submit"
        className="btn btn-danger"
        disabled={isPending}
      >
        {isPending ? "Deleting..." : "Delete"}
      </button>
    </form>
  );
}
