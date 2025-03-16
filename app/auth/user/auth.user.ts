'use server'
import {EmailAuthInterface,EmailAuthSignUp} from "@/app/supabaseTypes/interfaces";
import supabase from "@/app/supabase/supabase.configuration";
export async function EmailLogin(dataForm:EmailAuthInterface){

        const {error,data} = await supabase.auth.signInWithPassword(dataForm);

        return {userData:data , error:error?.message}

    
}
export async function EmailRegister(dataForm:EmailAuthSignUp){
        const {data,error} = await supabase.auth.signUp(dataForm);
        return {userData:data , error:error?.message}

}

export async function GoogleLogin(){
        await supabase.auth.signInWithOAuth({provider:'google',
                                                options:{
                                                redirectTo:`/dashboard`
                                                }

                                                        })

}