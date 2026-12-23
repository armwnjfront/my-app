import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import {
  ArrowRight,
  PenLine,
  Rocket,
  Sparkles,
  UsersRound,
  Users,
  Zap,
} from "lucide-react";
import CommunityCta from "./_component/community-cta";
import ContactForm from "./_component/contact-form";
import FeatureStrip from "./_component/feature-strip";
import HeroIllustration from "./_component/hero-illustration";
import PostsList from "./_component/Posts-list";
import PostsSkeleton from "./_component/posts-skeleton";

export const metadata = {
  title: "Home",
  description:
    "Discover stories, ideas, and thoughtful conversations from the next.app community.",
};

export default async function Home() {
  await connection();

  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="hero-badge">
            <Zap size={14} fill="currentColor" aria-hidden="true" />
            Welcome to next.app
          </span>

          <h1 className="hero-title" id="hero-title">
            Make room for{" "}
            <span className="gradient-text hero-title__accent">
              what matters.
            </span>
          </h1>

          <p className="hero-description">
            A modern platform to discover ideas, share your thoughts, and be
            part of an amazing community.
          </p>

          <div className="hero-actions">
            <Link href="#latest-posts" className="btn btn-primary hero-btn">
              <Rocket size={17} aria-hidden="true" />
              Explore Posts
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/sing-up" className="btn btn-secondary hero-btn">
              <UsersRound size={17} aria-hidden="true" />
              Join Community
            </Link>
          </div>

          <div className="hero-proof">
            <span className="hero-proof__stack" aria-hidden="true">
              <span className="hero-proof__icon">
                <Users size={14} />
              </span>
              <span className="hero-proof__icon">
                <PenLine size={14} />
              </span>
              <span className="hero-proof__icon">
                <Sparkles size={14} />
              </span>
            </span>
            <span>Read, write, and connect with curious minds.</span>
          </div>
        </div>

        <HeroIllustration />
      </section>

      <FeatureStrip />

      <section
        className="home-section"
        id="latest-posts"
        aria-labelledby="latest-posts-title"
      >
        <div className="section-heading">
          <div>
            <span className="eyebrow">Latest posts</span>
            <h2 className="section-title" id="latest-posts-title">
              Fresh ideas, straight to you
            </h2>
            <p className="section-subtitle">
              Discover the latest articles, stories, and perspectives from our
              community.
            </p>
          </div>
          <Link href="/posts" className="section-link section-heading__action">
            View all posts
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <Suspense fallback={<PostsSkeleton />}>
          <PostsList limit={6} />
        </Suspense>
      </section>

      <CommunityCta />

      <section
        className="home-contact"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="home-contact__copy">
          <span className="eyebrow">Get in touch</span>
          <h2 className="home-contact__title" id="contact-title">
            Let&apos;s start a conversation.
          </h2>
          <p className="home-contact__text">
            Have a question, an idea, or something you would like to share?
            Leave a note and it will land in our community inbox.
          </p>
          <ul className="home-contact__points">
            <li>
              <Sparkles size={16} aria-hidden="true" />
              Questions, ideas, and feedback are always welcome.
            </li>
            <li>
              <PenLine size={16} aria-hidden="true" />
              Tell us what you would like to read or write about next.
            </li>
          </ul>
        </div>

        <ContactForm />
      </section>
    </main>
  );
}
