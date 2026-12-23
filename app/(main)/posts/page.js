import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { X } from "lucide-react";
import { normalizePostSearch } from "@/lib/post";
import PostSearchForm from "../_component/post-search-form";
import PostsList from "../_component/Posts-list";
import PostsSkeleton from "../_component/posts-skeleton";

export const metadata = {
  title: "Posts",
  description:
    "Browse every story and idea shared by the next.app community, or search by title, content, or topic.",
};

export default async function PostsPage({ searchParams }) {
  await connection();

  const params = await searchParams;
  const rawQuery = typeof params?.q === "string" ? params.q : "";
  const query = normalizePostSearch(rawQuery);
  const retryHref = query ? `/posts?q=${encodeURIComponent(query)}` : "/posts";
  const emptyContent = query
    ? {
        title: "No stories found",
        description: `We couldn't find any stories matching "${query}". Try a different keyword or browse all stories.`,
        action: { href: "/posts", label: "Clear search" },
      }
    : {
        title: "No stories yet",
        description:
          "The first story is waiting to be written. Join the community and share something worth reading.",
        action: { href: "/sing-up", label: "Join the community" },
      };

  return (
    <main className="posts-page">
      <header className="posts-page__header">
        <span className="eyebrow">Community library</span>
        <h1>Explore all stories</h1>
        <p>
          Search by title, content, or topic to find your next read from the
          next.app community.
        </p>
      </header>

      <div className="posts-search-row">
        <PostSearchForm defaultValue={rawQuery.slice(0, 80)} size="large" />
        {query && (
          <Link href="/posts" className="btn btn-secondary posts-search__clear">
            <X size={16} aria-hidden="true" />
            Clear
          </Link>
        )}
      </div>

      <Suspense key={query} fallback={<PostsSkeleton count={6} />}>
        <PostsList
          search={query}
          headingLevel="h2"
          emptyTitle={emptyContent.title}
          emptyDescription={emptyContent.description}
          emptyAction={emptyContent.action}
          retryHref={retryHref}
        />
      </Suspense>
    </main>
  );
}
