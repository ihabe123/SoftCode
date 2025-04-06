import type {NextConfig} from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {

        remotePatterns: [{
            protocol: 'https',
            hostname: 'ruuccnqqcqrflncfligz.supabase.co'
        },
            {
                protocol: 'https',
                hostname: 'files.stripe.com'
            }
        ],
        dangerouslyAllowSVG: true,
        contentSecurityPolicy: "default-src 'self'; img-src * data: blob:;",
    },
    env: {
        SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
        SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        JWT_SECRET: process.env.JWT_TOKEN,

    },
    eslint: {
        ignoreDuringBuilds: true
    }


};

export default nextConfig;
