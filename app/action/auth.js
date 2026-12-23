"use server";

import prisma from "@/lib/prisma";
import { getToken } from "@/lib/session";
import { signInSchema, signUpSchema } from "@/validation/auth";
import { hash, compare } from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

function normalizePhoneNumber(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .trim()
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[\s()-]/g, "");
}

function getPhoneNumberCandidates(value) {
  const raw = typeof value === "string" ? value.trim() : "";
  const normalized = normalizePhoneNumber(value);
  const toLocalizedDigits = (startCode) =>
    normalized.replace(/[0-9]/g, (digit) =>
      String.fromCharCode(startCode + Number(digit)),
    );

  return [
    ...new Set(
      [raw, normalized, toLocalizedDigits(0x06f0), toLocalizedDigits(0x0660)]
        .filter(Boolean),
    ),
  ];
}

export default async function SignUp(formData) {
  if (typeof formData?.get !== "function") {
    return { success: false, message: "Invalid sign-up form." };
  }

  const rawPhoneNumber = formData.get("phoneNumber");
  const rawPassword = formData.get("password");
  const phoneNumber = normalizePhoneNumber(rawPhoneNumber);
  const password = typeof rawPassword === "string" ? rawPassword : "";
  const parsed = signUpSchema.safeParse({ phoneNumber, password });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid sign-up form.",
    };
  }

  try {
    const existingUser = await prisma.user.findFirst({
      where: {
        phoneNumber: {
          in: getPhoneNumberCandidates(rawPhoneNumber),
        },
      },
      select: { id: true },
    });

    if (existingUser) {
      return {
        success: false,
        message: "An account with this phone number already exists.",
      };
    }

    const hashPassword = await hash(parsed.data.password, 10);

    const user = await prisma.user.create({
      data: {
        phoneNumber: parsed.data.phoneNumber,
        password: hashPassword,
      },
    });

    const token = await getToken({ id: user.id });

    const cookieStore = await cookies();

    cookieStore.set("session-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });

    redirect("/dashboard");
  } catch (error) {
    if (error?.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("Error", error);
    return { success: false, message: "sign up unsuccessful!" };
  }
}

export async function SignIn(previousState, formData) {
  if (!formData && typeof previousState?.get === "function") {
    formData = previousState;
  }

  if (typeof formData?.get !== "function") {
    return {
      success: false,
      message: "the form data is not valid.",
    };
  }

  const rawPhone = formData.get("phoneNumber");
  const rawPassword = formData.get("password");

  const phoneNumber = normalizePhoneNumber(rawPhone);
  const password = typeof rawPassword === "string" ? rawPassword : "";
  const parsed = signInSchema.safeParse({ phoneNumber, password });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid sign-in form.",
    };
  }

  try {
    const users = await prisma.user.findMany({
      where: {
        phoneNumber: {
          in: getPhoneNumberCandidates(rawPhone),
        },
      },
      select: {
        id: true,
        password: true,
      },
    });

    let matchedUser = null;
    for (const user of users) {
      if (await compare(parsed.data.password, user.password)) {
        matchedUser = user;
        break;
      }
    }

    if (!matchedUser) {
      return {
        success: false,
        message: "The mobile number or password is incorrect.",
      };
    }

    const maxAge = 3600;
    const token = await getToken({ id: matchedUser.id });

    if (!token) {
      return { success: false, message: "error to create user !!!" };
    }

    const cookieStore = await cookies();
    cookieStore.set("session-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge,
    });

    redirect("/dashboard");
  } catch (error) {
    if (error?.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("SIGN IN ERROR:", error);
    return { success: false, message: "Error !!!" };
  }
}