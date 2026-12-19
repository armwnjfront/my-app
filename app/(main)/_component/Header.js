"use client";

import { axiosInstance } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, UserRound } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const { data, isPending } = useQuery({
    queryKey: ["session"],
    queryFn: () => axiosInstance.get("/auth/session"),
  });

  const authorized = data?.data?.authorized;

  return (
    <header className="site-header">
      <nav className="site-header__inner">
        <Link
          href="/"
          className="site-brand"
          aria-label="next.app home"
        >
          <span className="site-brand__mark">E</span>
          <span>next.app</span>
        </Link>

        <div className="site-nav">
          <Link href="/" className="nav-link">
            Home
          </Link>
          <Link href="/about" className="nav-link">
            About
          </Link>
          <Link
            href={authorized ? "/dashboard" : "/sign-in"}
            className="nav-action"
          >
            <UserRound size={17} />
            {isPending ? "Loading" : authorized ? "Dashboard" : "Sign in"}
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
