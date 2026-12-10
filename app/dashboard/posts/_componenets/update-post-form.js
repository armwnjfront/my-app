"use client";

import { useMutation } from "@tanstack/react-query";
import SelectPost from "./select-post";
import { axiosInstance } from "@/lib/axios";
import { updatePost } from "@/app/action/posts";

export default function UpdatePostForm() {
  const { mutate, isPending } = useMutation({
    mutationKey: ["update-post"],
    mutationFn: async (formData) => await updatePost(formData),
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
      <input type="text" placeholder="title" name="title" />
      <textarea placeholder="body" name="body" />
      <button className="bg-green-500 hover:bg-green-400" disabled={isPending}>
        update
      </button>
    </form>
  );
}
