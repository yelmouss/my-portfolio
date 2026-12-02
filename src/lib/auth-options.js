import GoogleProvider from "next-auth/providers/google";

export function isAuthorizedAdmin(email) {
  if (!email) return false;
  const authorized = (process.env.AUTHORIZED_ADMINS || "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

  return authorized.includes(email.toLowerCase());
}

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
  ],
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
  pages: { signIn: "/fr/admin" },
  callbacks: {
    async signIn({ account, profile }) {
      return (
        account?.provider === "google" &&
        profile?.email_verified === true &&
        isAuthorizedAdmin(profile.email)
      );
    },
  },
};
