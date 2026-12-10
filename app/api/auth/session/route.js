import { getUserSession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getUserSession();

  if (!session) {
    return NextResponse.json({ authorized: false });
  }

  return NextResponse.json({ authorized: true, id: session.id });
}
