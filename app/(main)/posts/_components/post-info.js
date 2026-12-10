import { getPostById } from "@/lib/post";
import prisma from "@/lib/prisma";
import { connection } from "next/server";

export default async function PostInfo({ id }) {
  await connection()
  const post = await getPostById(id)

  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-2xl">{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
}
