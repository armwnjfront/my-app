import Link from "next/link";
import { ArrowUpRight, PenLine } from "lucide-react";
import prisma from "@/lib/prisma";
import { getAdminAccess } from "@/lib/admin";

export default async function Dashboard() {
  const { status } = await getAdminAccess();
  if (status !== "admin") {
    return null;
  }

  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    select: {
      id: true,
      fullName: true,
      message: true,
      createdAt: true,
    },
  });

  return (
    <div className="dashboard-overview">
      <section className="dashboard-welcome">
        <span className="eyebrow">Workspace overview</span>
        <h1 className="section-title">
          Welcome back<span className="gradient-text">.</span>
        </h1>
        <p className="hero-description">
          Your ideas deserve a place to grow. Create a post, manage your tags,
          and share something meaningful with the community.
        </p>
        <Link className="dashboard-shortcut" href="/dashboard/posts">
          <PenLine size={17} />
          Manage your content
          <ArrowUpRight size={16} />
        </Link>
      </section>

      <section className="inbox-section" aria-labelledby="inbox-title">
        <header className="section-heading">
          <div>
            <span className="eyebrow">Messages</span>
            <h2 className="section-title" id="inbox-title">
              Contact inbox
            </h2>
            <p className="section-subtitle">
              Messages sent from the homepage.
            </p>
          </div>
          <span className="inbox-count">{messages.length} recent</span>
        </header>

        {messages.length === 0 ? (
          <p className="empty-state">No messages yet.</p>
        ) : (
          <div className="inbox-list">
            {messages.map((message) => (
              <article className="inbox-item" key={message.id}>
                <header className="inbox-item__header">
                  <h3>{message.fullName}</h3>
                  <time dateTime={message.createdAt.toISOString()}>
                    {new Intl.DateTimeFormat("en", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    }).format(message.createdAt)}
                  </time>
                </header>
                <p>{message.message}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
