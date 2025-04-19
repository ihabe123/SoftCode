'use client'

import { AuthSession, Session, User } from "@supabase/supabase-js";
import { GetCurrentUser } from "../supabase/auth/auth"
import { useEffect, useState } from "react";
import { on } from "events";
interface UserResponse {
    error : string | null;
    data : AuthSession | null;
    state : 'loading' | 'finished';
    
}
interface hooksProps {
    onUnauthenticated? : () => void;
    
}
export function useGetCurrentUser({onUnauthenticated}:Partial<hooksProps>={}): UserResponse {
    const [user, setUser] = useState<AuthSession | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [state, setState] = useState<'loading' | 'finished'>('loading')
    useEffect(() => {
    setState('loading');
      const fetchUser = async () => {
        const res = await GetCurrentUser()
        setUser(res?.data ? res.data : null)
        setError(res?.error ? res.error.message : null)
        if(!res.data?.access_token && onUnauthenticated){
          onUnauthenticated()
        }
        setState('finished')
      
      }
  
      fetchUser()
      
      
    }, [])
  
    return { error:error, data: user , state:state} }
  


