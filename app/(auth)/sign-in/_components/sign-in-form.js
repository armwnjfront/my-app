"use client";

import { SignIn } from "@/app/action/auth";
import Link from "next/link";

export default function SignInForm() {
  return (
    <div className="flex flex-col ">
      <Link className="p-3 pr-5 pl-5 m-4 rounded-2xl shadow text-center hover:bg-blue-200" href={"/"}> Back </Link>
      <form
        action={SignIn}
        className="flex flex-col gap-4 w-full max-w-100 mx-auto p-6 bg-white rounded-xl shadow-md"
      >
        <h1>sign in</h1>
        <input
          type="text"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
          name="phoneNumber"
          placeholder="Phone Number"
        />

        <input
          type="password"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
          name="password"
          placeholder="password"
        />

        <button className="p-2 shadow rounded bg-blue-500 text-white hover:bg-blue-400">
          sign in
        </button>
      </form>
    </div>
  );
}

//{isPending ? <Loader2 /> : "sign In !"}
//disabled={isPending}
