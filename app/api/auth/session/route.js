import { getAuthenticatedUser } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  const user = await getAuthenticatedUser();

  if (!user) {
    return NextResponse.json({ authorized: false });
  }

  return NextResponse.json({ authorized: true, id: user.id });
}
