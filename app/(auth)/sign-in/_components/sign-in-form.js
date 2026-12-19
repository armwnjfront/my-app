"use client";

import { SignIn } from "@/app/action/auth";
import Link from "next/link";
import { useActionState } from "react";
import { ArrowLeft, LoaderCircle, Sparkles } from "lucide-react";

export default function SignInForm() {
  const [state, formAction, isPending] = useActionState(SignIn, null);

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link className="auth-back" href="/">
          <ArrowLeft size={16} />
          Back to home
        </Link>
        <span className="eyebrow">
          <Sparkles size={14} />
          Your space awaits
        </span>
        <h1 className="auth-heading">Welcome back</h1>
        <p className="auth-description">
          Sign in to continue sharing what matters.
        </p>
        <form action={formAction} className="form-stack">
          <label>
            <span className="field-label">Phone number</span>
            <input
              type="tel"
              autoComplete="tel"
              className="field-input"
              name="phoneNumber"
              placeholder="Your phone number"
              required
            />
          </label>
          <label>
            <span className="field-label">Password</span>
            <input
              type="password"
              autoComplete="current-password"
              className="field-input"
              name="password"
              placeholder="Enter your password"
              required
            />
          </label>
          <button className="btn btn-primary" disabled={isPending}>
            {isPending && <LoaderCircle size={17} className="animate-spin" />}
            {isPending ? "Signing in..." : "Sign in"}
          </button>
          {state?.success === false && (
            <p className="status-error" role="alert">
              {state.message}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
