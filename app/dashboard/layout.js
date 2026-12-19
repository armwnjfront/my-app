import ReactQuery from "../context/react-query";
import SideBar from "./_component/sidebar";
import { getAdminAccess } from "@/lib/admin";
import { redirect } from "next/navigation";

export default async function DashboardLayout({ children }) {
  const { user, status } = await getAdminAccess();
  if (!user) {
    redirect("/sign-in");
  }

  if (status !== "admin") {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <span className="eyebrow">Admin access</span>
          <h1 className="auth-heading">
            {status === "unconfigured"
              ? "Admin setup required"
              : "Admin access required"}
          </h1>
          <p className="auth-description">
            {status === "unconfigured"
              ? "Set ADMIN_USER_ID in your .env file to the numeric ID of your admin account, then restart the app."
              : "This account is not authorized to access the admin dashboard."}
          </p>
        </section>
      </main>
    );
  }

  return (
    <div className="dashboard-layout">
      <SideBar />
      <main className="dashboard-main">
        <ReactQuery>{children}</ReactQuery>
      </main>
    </div>
  )
}