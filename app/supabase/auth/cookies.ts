'use server'
import { AuthSession, User } from "@supabase/supabase-js";
import { cookies } from "next/headers";

export async function CreateAuthCookies(user:AuthSession){
    const cookieStore = await cookies();
    cookieStore.set('softcode-userId',user.user.id,{sameSite:'lax',httpOnly:true,secure:true})
    cookieStore.set('softcode-accessToken',user.access_token,{sameSite:'lax',httpOnly:true,secure:true})
   
}