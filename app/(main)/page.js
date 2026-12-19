import PostsList from "./_component/Posts-list";
import ContactForm from "./_component/contact-form";

//export const dynamic = "force-dynamic";
// Suspense to change to dynamic
export const metadata = {
  title: "Home",
};

export default async function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <span className="eyebrow">A space for ideas</span>
          <h1 className="hero-title">
            Make room for
            <br />
            <span className="gradient-text">what matters.</span>
          </h1>
          <p className="hero-description">
            A thoughtful corner of the internet for sharing stories, ideas, and
            the things you are curious about.
          </p>
        </div>
        <ContactForm />
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span className="eyebrow">The latest</span>
            <h2 className="section-title">Fresh from the community</h2>
            <p className="section-subtitle">
              Discover ideas and stories shared by our writers.
            </p>
          </div>
        </div>
        <PostsList />
      </section>
    </div>
  );
}
