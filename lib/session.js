import "server-only";

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import prisma from "@/lib/prisma";

export async function getToken(payload) {
  const secret = process.env.SECRET;

  if (!secret) throw new Error("SECRET is not defined");

  const key = new TextEncoder().encode(secret);

  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(key);

  return token;
}

/*  export async function verifyToken(token) {
  const secret = process.env.SECRET;
  const key = new TextEncoder().encode(secret);
  const { payload } = await jwtVerify(token, key);

  return payload;
} */

export async function verifyToken(token) {
  const secret = process.env.SECRET;

  if (!token || !secret) return null;

  try {
    const key = new TextEncoder().encode(secret);
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });

    return payload;
  } catch (error) {
    return null;
  }
}

export async function getUserSession() {
  const cookieStore = await cookies();

  const token = cookieStore.get("session-token")?.value;

  return await verifyToken(token);
}

export async function getAuthenticatedUser() {
  const session = await getUserSession();
  const id = Number(session?.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }

  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      phoneNumber: true,
    },
  });
}
