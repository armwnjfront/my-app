import prisma from "@/lib/prisma";
import { verifyToken } from "@/lib/session";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();

  const token = cookieStore.get("session-token")?.value;

  const payload = await verifyToken(token);

  if (!payload) {
    return NextResponse.json(
      { massage: "not authorized" },
      {
        status: 403,
      },
    );
  }
  const users = await prisma.user.findMany();

  return NextResponse.json(users)
}
