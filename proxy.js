import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/session";

export default async function proxy(req) {
  const token = req.cookies.get("session-token")?.value;
  const payload = await verifyToken(token);

  if (!payload) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
  // run proxy just in this routes !
};
