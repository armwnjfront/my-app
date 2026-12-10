"use client";

import { axiosInstance } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

import { User } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const { data, session, isPending } = useQuery({
    queryKey: ["session"],
    queryFn: () => axiosInstance.get("/auth/session"),
  });

  console.log(data);
  const authorized = data?.data?.authorized;

  return (
    <header className="relative m-4 rounded-2xl border border-gray-200/10  p-3 shadow-lg">
      <nav className="flex items-center justify-between">
        <Link
          href={authorized ? "/dashboard" : "/sign-in"}
          className="rounded-xl border p-2.5 text-gray-300 transition-all duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
        >
          {authorized ? <User /> : "Sign-in"}
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className=" text-xl font-medium transition-colors duration-300 hover:text-blue-400"
          >
            Home
          </Link>

          <Link
            href="/about"
            className=" text-xl font-medium  transition-colors duration-300 hover:text-blue-400"
          >
            About
          </Link>
        </div>
      </nav>
    </header>
  );
}
