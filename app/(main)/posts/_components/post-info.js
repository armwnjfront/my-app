import { getPostById } from "@/lib/post";
import { connection } from "next/server";
import { notFound } from "next/navigation";

export default async function PostInfo({ id }) {
  await connection();
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  return (
    <article className="content-card">
      <span className="eyebrow">Community story</span>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}
