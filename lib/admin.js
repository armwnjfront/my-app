import "server-only";

import { getAuthenticatedUser } from "@/lib/session";

export function getAdminUserId() {
  const rawAdminId = process.env.ADMIN_USER_ID?.trim();

  if (!rawAdminId || !/^[1-9]\d*$/.test(rawAdminId)) {
    return null;
  }

  const adminUserId = Number(rawAdminId);

  return Number.isSafeInteger(adminUserId) ? adminUserId : null;
}

export async function getAdminAccess() {
  const user = await getAuthenticatedUser();
  if (!user) {
    return { user: null, status: "unauthenticated" };
  }

  const adminUserId = getAdminUserId();
  if (!adminUserId) {
    return { user, status: "unconfigured" };
  }

  if (user.id !== adminUserId) {
    return { user, status: "forbidden" };
  }

  return { user, status: "admin" };
}

export async function requireAdmin() {
  const access = await getAdminAccess();

  if (access.status === "admin") {
    return { ...access, ok: true, message: null };
  }

  const messages = {
    unauthenticated:
      "You must be signed in as an admin to perform this action.",
    unconfigured: "Admin access is not configured.",
    forbidden: "Admin access required.",
  };

  return {
    ...access,
    ok: false,
    message: messages[access.status] ?? "Admin access required.",
  };
}
