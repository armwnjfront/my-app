import { getAllPosts } from "@/lib/post";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default async function PostsList() {
  const posts = await getAllPosts();

  return (
    <div className="post-grid">
      {posts.length === 0 && (
        <p className="empty-state">No posts yet. Check back soon for new stories.</p>
      )}

      {posts.map((post) => (
        <Link
          prefetch
          key={post.id}
          href={`/posts/${post.id}`}
          className="post-card"
        >
          <span className="post-card__meta">Community story</span>
          <h3 className="post-card__title">{post.title}</h3>
          <p className="post-card__body">{post.body}</p>
          <div className="post-card__footer">
            <span>Explore story</span>
            <ArrowUpRight size={17} />
          </div>
        </Link>
      ))}
    </div>
  );
}
