import { getServerSession } from "next-auth/next";

import AdminEditor from "./AdminEditor";
import AdminSignIn from "./AdminSignIn";
import { authOptions, isAuthorizedAdmin } from "@/lib/auth-options";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Administration du blog | Yelmouss",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!isAuthorizedAdmin(session?.user?.email)) {
    return session?.user?.email ? (
      <AdminSignIn email={session.user.email} />
    ) : (
      <AdminSignIn />
    );
  }

  return <AdminEditor />;
}
