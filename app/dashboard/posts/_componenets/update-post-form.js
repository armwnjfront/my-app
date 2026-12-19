"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import SelectPost from "./select-post";
import { updatePost } from "@/app/action/posts";

export default function UpdatePostForm() {
  const queryClient = useQueryClient();
  const { mutate, isPending, isError, error, isSuccess, data } = useMutation({
    mutationKey: ["update-post"],
    mutationFn: async (formData) => {
      const result = await updatePost(formData);
      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },
    onSuccess: async () => {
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
        <h2 className="form-card__heading">Edit a post</h2>
        <p className="form-card__description">
          Update the title or story of one of your posts.
        </p>
      </div>
      <SelectPost />
      <label>
        <span className="field-label">New title</span>
        <input
          className="field-input"
          type="text"
          placeholder="Enter a new title"
          name="title"
          maxLength={125}
          required
        />
      </label>
      <label>
        <span className="field-label">New story</span>
        <textarea
          className="field-textarea"
          placeholder="Update the post content"
          name="body"
          maxLength={200}
          required
        />
      </label>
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
      <button className="btn btn-primary" disabled={isPending}>
        {isPending ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}
