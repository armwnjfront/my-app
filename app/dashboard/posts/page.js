import CreatePostForm from "./_componenets/create-post-form";
import CreateTagForm from "./_componenets/create-tag-form";
import DeletePostForm from "./_componenets/delete-post-form";
import DeleteTagForm from "./_componenets/delete-tag-form";
import UpdatePostForm from "./_componenets/update-post-form";
import { getAdminAccess } from "@/lib/admin";

export default async function Posts() {
  const { status } = await getAdminAccess();
  if (status !== "admin") {
    return null;
  }

  return (
    <div>
      <header className="dashboard-page-header">
        <span className="eyebrow">Content studio</span>
        <h1>Manage your posts</h1>
        <p>Create, update, and organize the stories you share.</p>
      </header>
      <div className="dashboard-posts-grid">
        <section className="dashboard-column" aria-label="Post management">
          <CreatePostForm />
          <UpdatePostForm />
          <DeletePostForm />
        </section>
        <section className="dashboard-column" aria-label="Tag management">
          <div>
            <h2 className="form-card__heading">Organize with tags</h2>
            <p className="form-card__description">
              Keep your content easy to discover.
            </p>
          </div>
          <CreateTagForm />
          <DeleteTagForm />
        </section>
      </div>
    </div>
  );
}
