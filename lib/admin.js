import "server-only";

import { getAuthenticatedUser } from "@/lib/session";

export async function getAdminAccess() {
  const user = await getAuthenticatedUser();
  if (!user) {
    return { user: null, status: "unauthenticated" };
  }

  const rawAdminId = process.env.ADMIN_USER_ID;
  const adminUserId = rawAdminId ? Number(rawAdminId) : NaN;
  if (!Number.isSafeInteger(adminUserId) || adminUserId <= 0) {
    return { user, status: "unconfigured" };
  }

  if (user.id !== adminUserId) {
    return { user, status: "forbidden" };
  }

  return { user, status: "admin" };
}
