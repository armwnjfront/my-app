"use client"


import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTag } from "@/app/action/tags";

import SelectTag from "./select-tag";

export default function DeleteTagForm() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationKey: ["delete-posts"],
    mutationFn: async (formData) => await deleteTag(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tags"] });
    },
  });

  return (
    <form
      action={mutate}
      className="p-4 shadow flex flex-col gap-2 *:p-2 *:shadow-sm *:rounded"
    >
      <SelectTag />
      <button className="bg-red-500 hover:bg-red-400">Delete</button>
    </form>
  );
}
