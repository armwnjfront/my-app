import { ArrowRight, Clock3 } from "lucide-react";
import Link from "next/link";

const COVER_TONES = ["violet", "blue", "magenta", "indigo"];
const WORDS_PER_MINUTE = 200;

function getReadingTime(body) {
  const text = typeof body === "string" ? body.trim() : "";

  if (!text) {
    return null;
  }

  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function getAuthor(post) {
  const profile = post.user?.profile;
  const fullName = [profile?.firstName, profile?.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  if (fullName) {
    const parts = fullName.split(/\s+/).filter(Boolean);
    const initials =
      parts.length > 1
        ? `${parts[0][0]}${parts[parts.length - 1][0]}`
        : fullName.slice(0, 2);

    return { name: fullName, initials: initials.toUpperCase() };
  }

  const memberId = post.user?.id ?? post.userId;
  return {
    name: `Member #${memberId}`,
    initials: memberId <= 99 ? `#${memberId}` : "M",
  };
}

export default function PostCard({ post, headingLevel = "h3" }) {
  const Heading = headingLevel === "h2" ? "h2" : "h3";
  const readingTime = getReadingTime(post.body);
  const author = getAuthor(post);
  const tags = (post.tags ?? [])
    .map((entry) => entry.tag?.name)
    .filter(Boolean);
  const primaryTag = tags[0] ?? "Story";
  const tone = COVER_TONES[Math.abs(Number(post.id) || 0) % COVER_TONES.length];
  const monogram = post.title?.trim().charAt(0).toUpperCase() || "S";

  return (
    <article className="post-card">
      <Link href={`/posts/${post.id}`} className="post-card__link" prefetch>
        <div className={`post-card__visual post-card__visual--${tone}`}>
          <span className="post-card__monogram" aria-hidden="true">
            {monogram}
          </span>
          <div className="post-card__visual-top">
            <span className="post-card__tag">{primaryTag}</span>
            {readingTime !== null && (
              <span className="post-card__readtime">
                <Clock3 size={13} aria-hidden="true" />
                {readingTime} min read
              </span>
            )}
          </div>
        </div>

        <div className="post-card__content">
          <Heading className="post-card__title">{post.title}</Heading>
          <p className="post-card__excerpt">{post.body}</p>
          <div className="post-card__footer">
            <span className="post-card__author">
              <span className="author-avatar" aria-hidden="true">
                {author.initials}
              </span>
              <span className="author-name">{author.name}</span>
            </span>
            <span className="post-card__arrow" aria-hidden="true">
              <ArrowRight size={17} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
