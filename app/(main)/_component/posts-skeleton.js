export default function PostsSkeleton({ count = 3 }) {
  return (
    <div
      className="post-grid"
      role="status"
      aria-live="polite"
      aria-label="Loading stories"
    >
      <span className="sr-only">Loading stories...</span>
      {Array.from({ length: count }).map((_, index) => (
        <div
          className="post-card post-card--skeleton"
          key={index}
          aria-hidden="true"
        >
          <div className="post-card__visual skeleton-block" />
          <div className="post-card__content">
            <div className="skeleton-line skeleton-line--title skeleton-block" />
            <div className="skeleton-line skeleton-block" />
            <div className="skeleton-line skeleton-line--short skeleton-block" />
            <div className="post-card__footer">
              <div className="skeleton-author">
                <span className="skeleton-avatar skeleton-block" />
                <span className="skeleton-line skeleton-line--meta skeleton-block" />
              </div>
              <div className="skeleton-arrow skeleton-block" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
