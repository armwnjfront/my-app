"use client";

import SignUp from "@/app/action/auth";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, LoaderCircle, Sparkles } from "lucide-react";
import Link from "next/link";

export default function SingUpForm() {
  const { mutate, isPending, isError, error } = useMutation({
    mutationKey: ["sing-up"],
    mutationFn: async (formData) => {
      const result = await SignUp(formData);
      if (result?.success === false) {
        throw new Error(result.message);
      }

      return result;
    },
  });

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link className="auth-back" href="/">
          <ArrowLeft size={16} />
          Back to home
        </Link>
        <span className="eyebrow">
          <Sparkles size={14} />
          Join the community
        </span>
        <h1 className="auth-heading">Create your account</h1>
        <p className="auth-description">
          A few details are all you need to get started.
        </p>
        <form
          className="form-stack"
          onSubmit={(event) => {
            event.preventDefault();
            mutate(new FormData(event.currentTarget));
          }}
        >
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
              autoComplete="new-password"
              className="field-input"
              name="password"
              placeholder="Create a password"
              required
            />
          </label>
          {isError && (
            <p className="status-error" role="alert">
              {error.message}
            </p>
          )}
          <button className="btn btn-primary" disabled={isPending}>
            {isPending && <LoaderCircle size={17} className="animate-spin" />}
            {isPending ? "Creating account..." : "Create account"}
          </button>
        </form>
      </section>
    </main>
  );
}
