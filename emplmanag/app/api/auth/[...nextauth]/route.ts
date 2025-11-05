import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // 🔐 Hardcoded users for testing
        const users = [
          { id: 1, name: "Employee", username: "employee", password: "1234", role: "employee" },
          { id: 2, name: "Admin", username: "admin", password: "admin123", role: "admin" },
        ];

        const user = users.find(
          u =>
            u.username === credentials?.username &&
            u.password === credentials?.password
        );

        if (user) return user;
        return null;
      },
    }),
  ],

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role;
      return session;
    },
  },
});

export { handler as GET, handler as POST };
