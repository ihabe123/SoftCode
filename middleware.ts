
import {NextRequest, NextResponse} from "next/server";

import {CheckFirstTimeJWT} from "@/app/supabase/companies";


import {getToken} from "next-auth/jwt";



export async  function middleware(req:NextRequest){
    // const token =await getToken({req,secret:process.env.NEXTAUTH_SECRET});

     // return NextResponse.redirect(new URL(`/dashboard/343434/complete-login`,req.url))
return NextResponse.next()





}
export  const config ={
    matcher: '/dashboard/:id',
}