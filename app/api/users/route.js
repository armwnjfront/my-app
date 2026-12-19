import { getAuthenticatedUser } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  const user = await getAuthenticatedUser();

  if (!user) {
    return NextResponse.json(
      { message: "not authorized" },
      {
        status: 401,
      },
    );
  }

  return NextResponse.json([user]);
}
