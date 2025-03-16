'use server'
import supabase from "@/app/supabase/supabase.configuration";

export async function VerifyUserId(id:string) {
    const {data} = await supabase.auth.getSession()
    return !!data.session?.user.id;
}
export async function VerifyUserToken(token:string|undefined){
    const {data} = await supabase.auth.getSession() ;
    return data.session?.access_token == token ;
}