"use client";

import { createTag } from "@/app/action/tags";
import { createTagSchema } from "@/validation/tag";
import { useMutation } from "@tanstack/react-query";

export default function CreateTagForm() {
  const {mutate, isPending} = useMutation({
    mutationKey: ["create-tag"],
    mutationFn: async (formData) => {
      const validation = createTagSchema.safeParse({
        name: formData.get("name"),
      });
      if (!validation.success) {
        throw new Error("failed to vaildate data");
      }

      return await createTag(validation.data);
    },
  });

  return (
    <form
      action={mutate}
      className="p-4 shadow flex flex-col gap-2 *:p-2 *:shadow-sm *:rounded"
    >
      <input type="text" name="name" placeholder="tag name" />
      <button disabled={isPending} className="bg-blue-500 hover:bg-blue-400">Create</button>
    </form>
  );
}
