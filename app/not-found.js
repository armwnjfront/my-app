import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div>
        <h1 className="not-found-code">404</h1>
        <p className="not-found-copy">
          This page wandered off. Let&apos;s get you back to the good stuff.
        </p>
        <Link href="/" className="btn btn-primary" style={{ marginTop: 24 }}>
          Back to home
        </Link>
      </div>
    </main>
  );
}