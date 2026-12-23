import PostCard from "./post-card";

export default function PostGrid({ posts, headingLevel = "h3" }) {
  return (
    <div className="post-grid">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} headingLevel={headingLevel} />
      ))}
    </div>
  );
}
