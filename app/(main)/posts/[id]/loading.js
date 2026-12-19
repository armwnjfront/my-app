export default function PostLoading() {
  return (
    <main className="content-page">
      <div className="content-card">
        <p className="card-description">Loading story...</p>
        <div className="loading-skeleton" />
        <div className="loading-skeleton loading-skeleton--short" />
      </div>
    </main>
  );
}