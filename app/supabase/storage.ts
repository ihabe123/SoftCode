import supabase from "./supabase.configuration";


export async function LoadCompanyLogo(userId: string | undefined, logo: File) {
    const {error} = await supabase.storage.from('companies_logo').upload(`/${userId}`, logo);
    if (error) {
        return { error };
      }
    
      return { error: null };
}