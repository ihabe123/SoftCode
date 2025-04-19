'use server'
import supabase from "@/app/supabase/supabase.configuration";
import { AuthSession } from "@supabase/supabase-js";
import {Session} from "next-auth";
import {JWT} from "next-auth/jwt";

export async function LoadCompanyData(id: string | undefined, name: string,  info: string) {

    const {error} = await supabase.from('companies').insert({id: id, company_name: name, information: info});
    // const upload = await supabase.storage.from('companies_logo').upload(`/${id}`, logo);
    if (error) {
        return { error };
      }
    
      return { error: null };


}

export async function CheckFirstTime(session: AuthSession | null) {
    const {data} = await supabase.from('companies').select('id').eq('id', session?.user.id)
    return data?.length === 0;

}

export async function GetCompanyTitle(userId: string) {
    const {data} = await supabase.from('companies').select('company_name').eq('id', userId)
    return data ? data[0].company_name : ''
}

export async function GetCompanyLogo(userId: string) {
    return supabase.storage.from('companies_logo').getPublicUrl(`/${userId}`).data.publicUrl;
}

export async function CheckFirstTimeJWT(session: JWT) {
    const {data} = await supabase.from('companies').select('id').eq('id', session.sub)
    return data?.length === 0;

}

export async function GetCompanyData(userId: string | undefined) {
    const {data} = await supabase.from('companies').select('company_name').eq('id', userId);
    const publicUrl = supabase.storage.from('companies_logo').getPublicUrl(`/${userId}`).data.publicUrl;

    return {
        title: !(data) || data[0].company_name,
        image: publicUrl,
    }

}