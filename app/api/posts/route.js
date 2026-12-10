import { getAllPosts } from "@/lib/post";
import { NextResponse } from "next/server";
import { tr } from "zod/locales";

export async function GET() {
  const posts = await getAllPosts()

  return NextResponse.json(posts);
}
