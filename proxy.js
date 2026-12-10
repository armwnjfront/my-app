// request => proxy => application

import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export default async function proxy(req) {
  const cookieStore = await cookies();
  const token = cookieStore.get("session-token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("sign-in", req.URL));
  }
  return NextResponse.next(); // Continue req
}

export const config = {
  matcher: ["/dashboard/:path*"],
  // run proxy just in this routes !
};
