import NextAuth, {NextAuthOptions} from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import supabase from "@/app/supabase/supabase.configuration";
import {SupabaseAdapter} from "@next-auth/supabase-adapter";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Crendentials',
            credentials: {
                email: {label: "Email", type: "email"},
                password: {label: "Password", type: "password"}
            },
            async authorize(credentials) {
                const {email, password} = credentials!;

                const {data: {user}, error} = await supabase.auth.signInWithPassword({
                    email,
                    password
                });
                const {data} = await supabase.from('admin').select('email').eq('email', user?.email);
                if (data?.length === 0) {
                    throw new Error('your not admin')
                }

                if (error || !user) {
                    return error?.message
                }

                return user;
            }
        }),
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
        GitHubProvider({
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        })

    ],
    adapter: SupabaseAdapter(supabase),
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

const handler = NextAuth(authOptions);
export {handler as GET, handler as POST};
