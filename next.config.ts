import type { NextConfig } from "next";
import Image from "next/image";

const nextConfig: NextConfig = {
  /* config options here */
    images:{

        remotePatterns : [{
            protocol : 'https',
            hostname : 'ruuccnqqcqrflncfligz.supabase.co'
        }],
        dangerouslyAllowSVG: true,
        contentSecurityPolicy: "default-src 'self'; img-src * data: blob:;",
    },
    env :{
   SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
        SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        JWT_SECRET:process.env.JWT_TOKEN
    },



};

export default nextConfig;
