

import { getAllPosts } from "@/lib/post";
import prisma from "@/lib/prisma";
import { cacheLife, cacheTag } from "next/cache";
import Link from "next/link";

export default async function PostsList() {


  const posts = await getAllPosts()

  return (
    <main className="flex items-center gap-4 p-5">
      <div className="grid grid-cols-5 gap-5">
        {posts.length === 0 && <p>No posts found!</p>}

        {posts.map((p) => (
          <Link prefetch={true } key={p.id} href={`/posts/${p.id}`}>
            <div className="flex w-60 flex-col items-center gap-3 rounded-2xl bg-blue-400 p-4 shadow shadow-white">
              <h2 className="text-2xl font-bold">{p.title}</h2>
              <p>{p.body}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
