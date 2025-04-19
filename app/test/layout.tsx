'use client';

import { SessionContext } from "../GlobalContext/sessionContext";
import { useGetCurrentUser } from "../hooks/useGetUsers";

import { redirect } from "next/navigation";

export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {
    
    const {data:session,state} = useGetCurrentUser(
            {
                onUnauthenticated() {
                    redirect('/auth');
                },
                
            }
        )
   
 return(
    <SessionContext.Provider value={{session :session}}>
        {state}
       {children}
        </SessionContext.Provider>
 )


}