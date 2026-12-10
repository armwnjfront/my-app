"use client";

import { axiosInstance } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Loader2Icon } from "lucide-react";
import { useState } from "react";

export default function SelectTags() {
  const [tags, setTags] = useState([]);
  const { data: t, isPending } = useQuery({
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

  /*if (t.data && t.data.length == 0) {
    return (
      <div>
        {" "}
        <p> No Tags </p>{" "}
      </div>
    );
  }*/

  if (t.data.length == 0) {
    return <div>no posts</div>;
  }

  return (
    <div className="flex gap-2 p-2 justify-center items-center *:shadow *:rounded">
      <input type="hidden" name="tags" value={tags.join(",")} />

      {t.data.map((tag) => (
        <button
          key={tag.id}
          value={tag.id}
          onClick={(ev) => setTags([...tags, ev.currentTarget.value])}
        >
          {tag.name}
        </button>
      ))}
    </div>
  );
}
