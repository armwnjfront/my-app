
"use client";

import SignUp from "@/app/action/auth";
import { useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

export default function SingUpForm() {
  const { mutate, isPending, data } = useMutation({
    mutationKey: ["sing-up"],
    mutationFn: SignUp,
  });

  console.log(data);

  return (
    <form
      className="flex flex-col gap-4 w-full max-w-100 mx-auto p-6 bg-white rounded-xl shadow-md"
      onSubmit={(e) => {
        e.preventDefault();
        mutate(new FormData(e.currentTarget));
      }}
    >
      <h1>sign up :</h1>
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

      <button
        disabled={isPending}
        className="p-2 shadow rounded bg-blue-500 text-white hover:bg-blue-400"
      >
        {isPending ? <Loader2 /> : "sign up !"}
      </button>
    </form>
  );
}
