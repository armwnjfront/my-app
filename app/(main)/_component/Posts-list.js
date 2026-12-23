import { getAllPosts } from "@/lib/post";
import PostGrid from "./post-grid";
import PostsFeedback from "./posts-feedback";

const DEFAULT_EMPTY = {
  title: "No stories yet",
  description:
    "The first story is waiting to be written. Join the community and share something worth reading.",
  action: { href: "/sing-up", label: "Join the community" },
};

export default async function PostsList({
  limit,
  search = "",
  headingLevel = "h3",
  emptyTitle = DEFAULT_EMPTY.title,
  emptyDescription = DEFAULT_EMPTY.description,
  emptyAction = DEFAULT_EMPTY.action,
  retryHref = "/",
}) {
  let posts;

  try {
    posts = await getAllPosts({ limit, search });
  } catch (error) {
    console.error("POSTS LOAD ERROR:", error);

    return (
      <PostsFeedback
        variant="error"
        title="Couldn't load stories"
        description="Something went wrong while loading the latest stories. Please try again in a moment."
        action={{ href: retryHref, label: "Try again" }}
      />
    );
  }

  if (posts.length === 0) {
    return (
      <PostsFeedback
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    );
  }

  return <PostGrid posts={posts} headingLevel={headingLevel} />;
}
