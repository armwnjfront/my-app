"use client";

import { submitContactMessage } from "@/app/action/contact";
import { useMutation } from "@tanstack/react-query";
import { LoaderCircle, Send } from "lucide-react";

export default function ContactForm() {
  const { mutate, isPending, isError, error, isSuccess, data } = useMutation({
    mutationKey: ["contact-message"],
    mutationFn: async (formData) => {
      const result = await submitContactMessage({
        fullName: formData.get("fullName"),
        message: formData.get("message"),
      });

      if (!result.success) {
        throw new Error(result.message);
      }

      return result;
    },
  });

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    mutate(new FormData(form), {
      onSuccess: () => form.reset(),
    });
  }

  return (
    <form className="contact-card form-stack" onSubmit={handleSubmit}>
      <div className="contact-card__header">
        <span className="contact-card__icon" aria-hidden="true">
          <Send size={18} />
        </span>
        <div>
          <h2 className="card-title">Send a message</h2>
          <p className="card-description">
            Share a question, an idea, or a simple hello.
          </p>
        </div>
      </div>
      <label>
        <span className="field-label">Your name</span>
        <input
          name="fullName"
          className="field-input"
          type="text"
          placeholder="e.g. Alex Morgan"
          maxLength={120}
          autoComplete="name"
          required
        />
      </label>
      <label>
        <span className="field-label">Message</span>
        <textarea
          name="message"
          placeholder="Write a few words..."
          className="field-textarea"
          minLength={5}
          maxLength={2000}
          required
        />
      </label>
      {isError && (
        <p className="status-error" role="alert">
          {error.message}
        </p>
      )}
      {isSuccess && (
        <p className="status-success" role="status">
          {data.message}
        </p>
      )}
      <button
        type="submit"
        className="btn btn-primary contact-submit"
        disabled={isPending}
      >
        {isPending ? (
          <>
            <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            Send a message
            <Send size={16} aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
