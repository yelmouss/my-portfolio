import { getServerSession } from "next-auth/next";

import { authOptions, isAuthorizedAdmin } from "@/lib/auth-options";

export async function getAdminSession() {
  const session = await getServerSession(authOptions);
  if (!isAuthorizedAdmin(session?.user?.email)) return null;
  return session;
}
