"use client";

import { axiosInstance } from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import {
  ChevronRight,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import PostSearchForm from "./post-search-form";

const NAV_LINKS = [
  {
    href: "/",
    label: "Home",
    isActive: (pathname) => pathname === "/",
  },
  {
    href: "/posts",
    label: "Posts",
    isActive: (pathname) => pathname.startsWith("/posts"),
  },
  {
    href: "/about",
    label: "About",
    isActive: (pathname) => pathname === "/about",
  },
  {
    href: "/#contact",
    label: "Contact",
    isActive: () => false,
  },
];

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data, isPending } = useQuery({
    queryKey: ["session"],
    queryFn: () => axiosInstance.get("/auth/session"),
  });

  const authorized = Boolean(data?.data?.authorized);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  function renderAuthActions(mobile = false) {
    if (isPending) {
      return (
        <span
          className={`auth-placeholder${mobile ? " auth-placeholder--mobile" : ""}`}
          aria-hidden="true"
        />
      );
    }

    if (authorized) {
      return (
        <Link href="/dashboard" className="btn btn-primary btn-sm">
          <LayoutDashboard size={15} aria-hidden="true" />
          Dashboard
        </Link>
      );
    }

    return (
      <>
        <Link href="/sign-in" className="btn btn-secondary btn-sm">
          Sign in
        </Link>
        <Link href="/sing-up" className="btn btn-primary btn-sm">
          Sign up
        </Link>
      </>
    );
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-brand" aria-label="next.app home">
          <span className="site-brand__mark" aria-hidden="true">
            N
          </span>
          <span>next.app</span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active = link.isActive(pathname);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`site-nav__link${active ? " site-nav__link--active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <PostSearchForm />
          <div className="site-header__auth">{renderAuthActions()}</div>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <div className="mobile-menu" id="mobile-navigation">
          <div className="mobile-menu__inner">
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const active = link.isActive(pathname);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`mobile-nav__link${active ? " mobile-nav__link--active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                    <ChevronRight size={17} aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <PostSearchForm />

            <div
              className={`mobile-menu__auth${authorized && !isPending ? " mobile-menu__auth--single" : ""}`}
            >
              {renderAuthActions(true)}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
