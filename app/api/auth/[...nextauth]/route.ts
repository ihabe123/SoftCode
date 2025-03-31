import NextAuth, {NextAuthOptions} from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";


export const authOptions: NextAuthOptions = {
    providers: [

        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
        GitHubProvider({
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        })

    ],

    cookies: {
        sessionToken: {
            name: 'session_token',
            options: {
                httpOnly: true,
                sameSite: "lax",
                path: "/",
                secure: true,
                maxAge: 60 * 60 * 24 * 5
            },
        },
        csrfToken: {
            name: "csrf_token",
            options: {
                httpOnly: true,
                sameSite: "lax",
                path: "/",
                secure: true,
                maxAge: 60 * 60 * 24 * 5
            }

        },
        callbackUrl: {
            name: 'callback_url',
            options: {
                httpOnly: true,
                sameSite: "lax",
                path: "/",
                secure: true,
                maxAge: 60 * 60 * 24 * 5
            }

        }
    },

    session: {

        maxAge: 60 * 60 * 24 * 5
    },
    callbacks: {
        async jwt({token, user}) {
            // If this is the first time the user logs in, store their Google ID in the token
            if (user) {
                // user.sub is the unique ID for the user from Google
                token.id = user.id || user.sub; // 'sub' for Google OAuth
            }
            return token;
        },
        async session({session, token}) {
            // Attach the user ID from the token to the session
            if (token?.id) {
                session.user.id = token.id; // Adding the 'id' from the token to the session
            }
            return session;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
};

const {handler} = NextAuth({
    providers: [

        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
        GitHubProvider({
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        })

    ],

    cookies: {
        sessionToken: {
            name: 'session_token',
            options: {
                httpOnly: true,
                sameSite: "lax",
                path: "/",
                secure: true,
                maxAge: 60 * 60 * 24 * 5
            },
        },
        csrfToken: {
            name: "csrf_token",
            options: {
                httpOnly: true,
                sameSite: "lax",
                path: "/",
                secure: true,
                maxAge: 60 * 60 * 24 * 5
            }

        },
        callbackUrl: {
            name: 'callback_url',
            options: {
                httpOnly: true,
                sameSite: "lax",
                path: "/",
                secure: true,
                maxAge: 60 * 60 * 24 * 5
            }

        }
    },

    session: {

        maxAge: 60 * 60 * 24 * 5
    },
    callbacks: {
        async jwt({token, user}) {
            // If this is the first time the user logs in, store their Google ID in the token
            if (user) {
                // user.sub is the unique ID for the user from Google
                token.id = user.id || user.sub; // 'sub' for Google OAuth
            }
            return token;
        },
        async session({session, token}) {
            // Attach the user ID from the token to the session
            if (token?.id) {
                session.user.id = token.id; // Adding the 'id' from the token to the session
            }
            return session;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
});

export {handler as GET, handler as POST}
