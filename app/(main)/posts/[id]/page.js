
import PostInfo from "../_components/post-info";
import { getPostById } from "@/lib/post";
import { connection } from "next/server";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata({ params }) {
  await connection();
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    return { title: "Post not found | next.app" };
  }

  return {
    title: post.title,
    description: post.body,
  };
}

export default async function Post({ params }) {
  const { id } = await params;

  return (
    <main className="content-page">
      <Link href="/" className="auth-back">
        <ArrowLeft size={16} />
        Back to stories
      </Link>
      <PostInfo id={id} />
    </main>
  );
}
