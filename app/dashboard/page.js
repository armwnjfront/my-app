import Link from "next/link";
import { ArrowUpRight, PenLine } from "lucide-react";

export default function Dashboard() {
  return (
    <section className="dashboard-welcome">
      <span className="eyebrow">Workspace overview</span>
      <h1 className="section-title">
        Welcome back<span className="gradient-text">.</span>
      </h1>
      <p className="hero-description">
        Your ideas deserve a place to grow. Create a post, manage your tags, and
        share something meaningful with the community.
      </p>
      <Link className="dashboard-shortcut" href="/dashboard/posts">
        <PenLine size={17} />
        Manage your content
        <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
