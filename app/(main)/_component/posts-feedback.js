import { ArrowRight, Inbox, RefreshCw, TriangleAlert } from "lucide-react";
import Link from "next/link";

export default function PostsFeedback({
  variant = "empty",
  title,
  description,
  action,
}) {
  const isError = variant === "error";
  const Icon = isError ? TriangleAlert : Inbox;
  const ActionIcon = isError ? RefreshCw : ArrowRight;

  return (
    <div
      className={`posts-feedback${isError ? " posts-feedback--error" : ""}`}
      role={isError ? "alert" : "status"}
    >
      <span className="posts-feedback__icon" aria-hidden="true">
        <Icon size={22} />
      </span>
      <h2 className="posts-feedback__title">{title}</h2>
      <p className="posts-feedback__text">{description}</p>
      {action && (
        <Link href={action.href} className="btn btn-secondary btn-sm">
          {action.label}
          <ActionIcon size={15} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
