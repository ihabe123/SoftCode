import supabase from "../supabase.configuration";
import { CreateAuthCookies } from "./cookies";

export async function signInWithGoogle(){
    const d = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: `${window.location.origin}/dashboard`,
        },
    });
    return {error: d.error, data: d.data};
}
export async function signInWithGithub(){
    const d = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
            redirectTo: `${window.location.origin}/dashboard`,
        },
    })
    return {error: d.error, data: d.data};

}
export async function GetCurrentUser(){
    const {data,error} = await supabase.auth.getSession();
    if(error) return {error, data: null};
    if(data.session){
        await CreateAuthCookies(data.session);
    } return {error: null, data: data.session};
}

export async function signOut(){
    const { error } = await supabase.auth.signOut()
    return {error};
}

