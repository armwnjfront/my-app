"use client";

import { axiosInstance } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import { Loader2Icon } from "lucide-react";

export default function SelectTag() {
  
  const { data: tags, isPending, isError, error } = useQuery({
    queryKey: ["tags"],
    queryFn: async () => await axiosInstance.get("/posts/tags"),
  });

  if (isPending) {
    return (
      <div className="card-description">
        <Loader2Icon />
        Loading tags...
      </div>
    );
  }

  if (isError) {
    return (
      <p className="status-error" role="alert">
        {error.message}
      </p>
    );
  }

  if (!tags?.data || tags.data.length === 0) {
    return <div className="empty-state">No tags available.</div>;
  }

  return (
    <select name="id" className="field-select" aria-label="Select a tag">
      {tags.data.map((t) => (
        <option key={t.id} value={t.id}>
          {t.name}
        </option>
      ))}
    </select>
  );
}
