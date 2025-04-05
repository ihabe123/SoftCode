import NextAuth, {NextAuthOptions} from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";

const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
        GitHubProvider({
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        }),
    ],
    session: {maxAge: 60 * 60 * 24 * 5},
    callbacks: {
        async jwt({token, user}) {
            if (user) token.id = user.id;
            return token;
        },
        async session({session, token}) {
            if (token?.id) session.user.id = token.id as string;
            return session;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,

};

// NextAuth handler setup
const handler = NextAuth(authOptions);

// Export GET and POST handlers as named exports
export const GET = handler;
export const POST = handler;
