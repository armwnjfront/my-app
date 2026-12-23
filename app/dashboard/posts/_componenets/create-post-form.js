"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost } from "@/app/action/posts";
import SelectTags from "./select-tags";
import { useState } from "react";

export default function CreatePostForm() {
  const queryClient = useQueryClient();
  const [formKey, setFormKey] = useState(0);

  const { mutate, isPending, isError, error, isSuccess } = useMutation({
    mutationKey: ["create-posts"],

    mutationFn: async (formData) => {
      const title = formData.get("title");
      const body = formData.get("body");
      const selectedTags = formData.get("tags");
      const tags =
        typeof selectedTags === "string" && selectedTags.length > 0
          ? selectedTags.split(",")
          : [];

      if (tags.length === 0) {
        throw new Error("Select at least one tag.");
      }

      const result = await createPost({ title, body, tags });

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    mutate(formData, {
      onSuccess: () => {
        form.reset();
        setFormKey((key) => key + 1);
      },
    });
  }

  return (
    <form
      key={formKey}
      onSubmit={handleSubmit}
      className="form-card"
    >
      <div>
        <h2 className="form-card__heading">Create a new post</h2>
        <p className="form-card__description">
          Share an idea or story with the community.
        </p>
      </div>
      <label>
        <span className="field-label">Post title</span>
        <input
          className="field-input"
          type="text"
          placeholder="Give your post a clear title"
          name="title"
          required
          maxLength={125}
        />
      </label>
      <div>
        <span className="field-label">Choose tags</span>
        <SelectTags />
      </div>
      <label>
        <span className="field-label">Your story</span>
        <textarea
          className="field-textarea"
          placeholder="What would you like to share?"
          name="body"
          required
          maxLength={200}
        />
      </label>

      {isSuccess && (
        <p className="status-success" role="status">
          Post created successfully!
        </p>
      )}

      {isError && (
        <p className="status-error" role="alert">
          {error.message}
        </p>
      )}

      <button
        type="submit"
        className="btn btn-primary"
        disabled={isPending}
      >
        {isPending ? "Creating..." : "Create"}
      </button>
    </form>
  );
}
