"use client";

import { axiosInstance } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import { Loader2Icon } from "lucide-react";
import { useState } from "react";

export default function SelectTags() {
  const [tags, setTags] = useState([]);
  const { data: t, isPending, isError, error } = useQuery({
    queryKey: ["tags"],
    queryFn: async () => await axiosInstance.get("/posts/tags"),
  });

  if (isPending) {
    return (
      <div className="card-description">
        <Loader2Icon size={16} className="animate-spin" />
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

  if (!t?.data || t.data.length === 0) {
    return (
      <div className="card-description">
        <input type="hidden" name="tags" value="" />
        <p>No tags available. Create a tag before creating a post.</p>
      </div>
    );
  }

  return (
    <div className="tag-picker">
      <input type="hidden" name="tags" value={tags.join(",")} />

      {t.data.map((tag) => (
        <button
          type="button"
          className="tag-chip"
          type="button"
          key={tag.id}
          value={tag.id}
          aria-pressed={tags.includes(String(tag.id))}
          onClick={(ev) => {
            const tagId = ev.currentTarget.value;
            setTags((currentTags) =>
              currentTags.includes(tagId)
                ? currentTags.filter((id) => id !== tagId)
                : [...currentTags, tagId],
            );
          }}
        >
          {tag.name}
        </button>
      ))}
    </div>
  );
}
