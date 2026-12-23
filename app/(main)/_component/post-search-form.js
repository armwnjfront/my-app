import { Search } from "lucide-react";

export default function PostSearchForm({ defaultValue = "", size = "compact" }) {
  const isLarge = size === "large";

  if (isLarge) {
    return (
      <form action="/posts" method="get" role="search" className="posts-search">
        <Search className="posts-search__icon" size={19} aria-hidden="true" />
        <input
          className="posts-search__input"
          type="search"
          name="q"
          defaultValue={defaultValue}
          placeholder="Search by title, content, or tag..."
          aria-label="Search posts"
          maxLength={80}
        />
        <button type="submit" className="btn btn-primary posts-search__submit">
          Search
        </button>
      </form>
    );
  }

  return (
    <form action="/posts" method="get" role="search" className="site-search">
      <input
        className="site-search__input"
        type="search"
        name="q"
        placeholder="Search posts..."
        aria-label="Search posts"
        maxLength={80}
      />
      <button type="submit" className="site-search__submit" aria-label="Search posts">
        <Search size={16} aria-hidden="true" />
      </button>
    </form>
  );
}
