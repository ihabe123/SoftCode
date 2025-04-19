'use client';
import { AuthSession } from '@supabase/supabase-js';
import { createContext } from 'react';
type props = {
    session: AuthSession | null;
    
}
export const SessionContext = createContext<props>({session : null});