"use client";

import { deletePost } from "@/app/action/posts";
import SelectPost from "./select-post";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function DeletePostForm() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationKey: ["delete-posts"],
    mutationFn: async (formData) => await deletePost(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  return (
    <form
      action={mutate}
      className="p-4 shadow flex flex-col gap-2 *:p-2 *:shadow-sm *:rounded"
    >
      <SelectPost />
      <button className="bg-red-500 hover:bg-red-400">Delete</button>
    </form>
  );
}
