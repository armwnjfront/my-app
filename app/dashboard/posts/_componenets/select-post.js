"use client";

import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axios";

export default function SelectPost() {
  const { data: posts, isPending, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await axiosInstance.get("/posts");
      return res.data;
    },
  });

  if (isPending) {
    return <div className="card-description">Loading posts...</div>;
  }

  if (isError) {
    return (
      <p className="status-error" role="alert">
        {error.message}
      </p>
    );
  }

  if (!posts || posts.length === 0) {
    return <div className="empty-state">No posts available.</div>;
  }

  return (
    <select name="id" className="field-select" aria-label="Select a post">
      {posts.map((p) => (
        <option key={p.id} value={p.id}>
          {p.title}
        </option>
      ))}
    </select>
  );
}