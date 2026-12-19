"use client";

import { createTag } from "@/app/action/tags";
import { createTagSchema } from "@/validation/tag";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function CreateTagForm() {
  const queryClient = useQueryClient();
  const { mutate, isPending, isError, error, isSuccess, data } = useMutation({
    mutationKey: ["create-tag"],
    mutationFn: async (formData) => {
      const validation = createTagSchema.safeParse({
        name: formData.get("name"),
      });
      if (!validation.success) {
        throw new Error("Enter a valid tag name.");
      }

      const result = await createTag(validation.data);
      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["tags"] });
    },
  });

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    mutate(new FormData(form), {
      onSuccess: () => form.reset(),
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="form-card"
    >
      <label>
        <span className="field-label">Tag name</span>
        <input
          className="field-input"
          type="text"
          name="name"
          placeholder="e.g. Design"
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
      <button
        type="submit"
        disabled={isPending}
        className="btn btn-secondary"
      >
        {isPending ? "Creating..." : "Create"}
      </button>
    </form>
  );
}
