import { getAuthenticatedUser } from "@/lib/session";
import { getPostsByUserId } from "@/lib/post";
import { NextResponse } from "next/server";

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const posts = await getPostsByUserId(user.id);
  return NextResponse.json(posts);
}
