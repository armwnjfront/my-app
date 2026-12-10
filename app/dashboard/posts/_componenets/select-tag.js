"use client";

import { axiosInstance } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import { Loader2Icon } from "lucide-react";

export default function SelectTag() {
  
  const { data: tags, isPending } = useQuery({
    queryKey: ["tags"],
    queryFn: async () => await axiosInstance.get("/posts/tags"),
  });

  if (isPending) {
    return (
      <div className="flex items-center justify-center opacity-80">
        <Loader2Icon />
      </div>
    );
  }

  if (tags.data.length == 0) {
    return <div>no posts</div>;
  }

  return (
    <select name="id" className="my-10">
      {tags.data.map((t) => (
        <option key={t.id} value={t.id}>
          {t.name}
        </option>
      ))}
    </select>
  );
}
