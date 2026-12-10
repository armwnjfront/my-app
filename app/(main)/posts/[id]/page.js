
import { notFound } from "next/navigation";
import PostInfo from "../_components/post-info";
import { getPostById } from "@/lib/post";
import { connection } from "next/server";


export async function generateMetadata({ params }) {
  await connection()
  const { id } = await params;
  const post = await getPostById(id);

  return {
    title: post.title,
    description: post.body,
  };
}

export default async function Post({ params }) {
  const { id } = await params;

  return <div className="flex flex-col p-3 gap-3 items-center justify-center"> 
    <p className="text-3xl font-semibold"> Post </p>
    <PostInfo id={id} />
  </div>;
}
