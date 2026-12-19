"use client"


import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTag } from "@/app/action/tags";

import SelectTag from "./select-tag";

export default function DeleteTagForm() {
  const queryClient = useQueryClient();

  const { mutate, isPending, isError, error, isSuccess, data } = useMutation({
    mutationKey: ["delete-tag"],
    mutationFn: async (formData) => {
      const result = await deleteTag(formData);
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
    mutate(new FormData(event.currentTarget));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="form-card"
    >
      <div>
        <h3 className="form-card__heading">Remove a tag</h3>
        <p className="form-card__description">
          Remove a tag from your content library.
        </p>
      </div>
      <SelectTag />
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
        className="btn btn-danger"
      >
        {isPending ? "Deleting..." : "Delete"}
      </button>
    </form>
  );
}
