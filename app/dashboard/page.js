import { verifyToken } from "@/lib/session";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function Dashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session-token")?.value;
  const payload = await verifyToken(token);
  if (!payload) {
    redirect("/sign-in");
  }

  //how to validate token ?

  return <h1>Dashboard</h1>;
}
