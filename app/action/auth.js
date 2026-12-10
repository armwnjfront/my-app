"use server";

import { Prisma } from "@/lib/generated/prisma/client";
import prisma from "@/lib/prisma";
import { getToken } from "@/lib/session";
import { hash, compare } from "bcryptjs";
import { cookies } from "next/headers";

export default async function SignUp(formData) {
  const phoneNumber = formData.get("phoneNumber");
  const password = formData.get("password");

  try {
    const hashPassword = await hash(password, 10);

    const user = await prisma.user.create({
      data: {
        phoneNumber,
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

    return { success: true, message: "sign up successful!" };
  } catch (error) {
    console.error("Error", error);
    return { success: false, message: "sign up unsuccessful!" };
  }
}

/*export async function SignIn(formData) {
  const phoneNumber = formData.get("phoneNumber");
  const password = formData.get("password");

  try {
    const user = await prisma.user.findUnique({
      where: {
        phoneNumber,
      },
    });

    if (!user) {
      return { success: false, message: "user does not exists" };
    }

    const comparePass = await compare(password, user.password);

    if (!comparePass) {
      return { success: false, message: "data is incorrect !!!" };
    }

    // create session
    const token = await getToken({ id: user.id });

    // save session in cookie
    const cookieStore = await cookies();

    cookieStore.set("session-token", token, {
      path: "/",
      maxAge: 3600,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
    console.log("COOKIE:", cookieStore.get("session-token"));
    return { success: true, message: "sign in successful!" };
  } catch (error) {
    console.error("Error", error);
    return { success: false, message: "sign in unsuccessful!" };
  }
} */

export async function SignIn(formData) {
  const rawPhone = formData.get("phoneNumber");
  const rawPassword = formData.get("password");

  const phoneNumber = typeof rawPhone === "string" ? rawPhone.trim() : "";
  const password = typeof rawPassword === "string" ? rawPassword : "";

  if (!phoneNumber || !password) {
    return {
      success: false,
      message: "شماره موبایل و رمز عبور الزامی هستند.",
    };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { phoneNumber },
    });

    if (!user) {
      return {
        success: false,
        message: "شماره موبایل یا رمز عبور اشتباه است.",
      };
    }

    const comparePass = await compare(password, user.password);

    if (!comparePass) {
      return {
        success: false,
        message: "شماره موبایل یا رمز عبور اشتباه است.",
      };
    }

    // اگر نشست‌ها را در دیتابیس نگهداری می‌کنید، سشن‌های قبلی را اینجا حذف کنید:
    // await prisma.session.deleteMany({ where: { userId: user.id } });

    const maxAge = 3600; // 1 hour
    const token = await getToken({ id: user.id });

    if (!token) {
      return { success: false, message: "خطا در ایجاد نشست کاربری." };
    }

    const cookieStore = await cookies();
    cookieStore.set("session-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge,
    });

    return { success: true, message: "ورود با موفقیت انجام شد." };
  } catch (error) {
    console.error("SIGN IN ERROR:", error);
    return { success: false, message: "خطایی در ورود رخ داد." };
  }
}