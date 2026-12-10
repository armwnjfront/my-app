"use client";

import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axios";

export default function SelectPost() {
  const { data: posts = [], isPending } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await axiosInstance.get("/posts");
      return res.data;
    },
  });

  if (isPending) {
    return <div>Loading...</div>;
  }

  if (posts.length === 0) {
    return <div>No Posts</div>;
  }

  return (
    <select name="id" className="my-10">
      {posts.map((p) => (
        <option key={p.id} value={p.id}>
          {p.title}
        </option>
      ))}
    </select>
  );
}