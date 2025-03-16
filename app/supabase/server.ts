import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';


type SupabaseServerClientOptions = {
    req?: NextRequest;
    res?: NextResponse;
};

// Updated server client factory
export async function getSupabaseServerClient({ req, res }: SupabaseServerClientOptions = {}) {
    const cookieStore = req ? req.cookies : await cookies();

    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            // Modern cookie interface (no deprecated CookieMethodsServerDeprecated)
            cookies: {
                getAll() {
                    return cookieStore.getAll().map(({ name, value }) => ({ name, value }));
                },
                setAll(cookiesToSet) {
                    if (req && res) {
                        cookiesToSet.forEach(({ name, value, options }) =>
                            res.cookies.set(name, value, options)
                        );
                    } else if (!req) {
                        cookiesToSet.forEach(({ name, value, options }) =>
                            cookies().set(name, value, options)
                        );
                    }
                    // Middleware: No-op for setting cookies
                },
            },
        }
    );
}