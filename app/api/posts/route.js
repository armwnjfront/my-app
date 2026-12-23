import { requireAdmin } from "@/lib/admin";
import { getPostsByUserId } from "@/lib/post";
import { NextResponse } from "next/server";

export async function GET() {
  const access = await requireAdmin();
  if (!access.ok) {
    const status = access.status === "unauthenticated" ? 401 : 403;
    return NextResponse.json({ message: access.message }, { status });
  }

  const posts = await getPostsByUserId(access.user.id);
  return NextResponse.json(posts);
}
