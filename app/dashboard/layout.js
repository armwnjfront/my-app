import ReactQuery from "../context/react-query";
import SideBar from "./_component/sidebar";
import { getAuthenticatedUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function DashboardLayout({ children }) {
  const user = await getAuthenticatedUser();
  if (!user) {
    redirect("/sign-in");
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