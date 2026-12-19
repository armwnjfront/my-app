"use client";

import { submitContactMessage } from "@/app/action/contact";
import { useMutation } from "@tanstack/react-query";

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
      <div>
        <span className="eyebrow">Start a conversation</span>
        <h2 className="card-title">Have something on your mind?</h2>
        <p className="card-description">
          Leave a note and let the conversation begin.
        </p>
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
      <button type="submit" className="btn btn-primary" disabled={isPending}>
        {isPending ? "Sending..." : "Send a message"}
      </button>
    </form>
  );
}
