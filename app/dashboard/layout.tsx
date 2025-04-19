'use client'
import React, {useEffect, useState} from "react";
import {SidebarInset, SidebarProvider} from "@/components/ui/sidebar";
import {DashSidebar} from "@/app/dashboard/DashSidebar";
import {useSession} from "next-auth/react";
import {redirect, usePathname} from "next/navigation";
import Loading from "@/app/loading";
import dayjs from "dayjs";
import {DashNavbar} from "@/components/navbar/DashNavbar";
import {CheckFirstTime, GetCompanyData} from "@/app/supabase/companies";
import {CompanyContext} from "@/app/GlobalContext/user.context";
import {useQuery} from "@tanstack/react-query";
import { SessionContext } from "../GlobalContext/sessionContext";
import { AuthSession } from "@supabase/supabase-js";
import { useGetCurrentUser } from "../hooks/useGetUsers";


export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {


    const [title, setTitle] = useState<string | undefined>(undefined);
    const [publicUrl, setPublicUrl] = useState<string | undefined>(undefined);
    
    const pathname = usePathname();
    const id = pathname.split("/")[2];
    // const {status, data} = useSession({
    //     required: true,
    //     onUnauthenticated() {
    //         redirect('/auth');
    //     },
    // });
    const {data:session,state} = useGetCurrentUser();
    const isFirstTime = useQuery({
        queryKey: ['isFirstTime'],
        queryFn: () => CheckFirstTime(session),
        enabled: !!session?.user.id,
        staleTime: Infinity,

    })
    const CompanyData = useQuery({
        queryKey: ['companyData'],
        queryFn: () => GetCompanyData(session?.user.id),
        enabled: !!session?.user.id && isFirstTime.data === false,
        staleTime: Infinity


    })

    useEffect(() => {
        // if (isFirstTime.data === true) {
        //     redirect(`/dashboard/${session?.user.id}/complete-login`)
        // }
        if (CompanyData.isSuccess) {
            setTitle(CompanyData.data.title);
            setPublicUrl(CompanyData.data.image);
        }
       
        
    }, [ CompanyData.isSuccess, session?.user.id, isFirstTime.data]);

   
   

    return (

        <CompanyContext value={{title, publicUrl}}>
            <SidebarProvider className="w-screen h-full " defaultOpen={false}>
                    <SessionContext.Provider value={{session: session}}>
                    {state === 'loading' ? (
                    <Loading/>
                ) : state === 'finished' && (
                    <>
                        <DashSidebar/>
                        <main className="w-full  h-full  ">
                            <SidebarInset className="">
                                <DashNavbar isFirstTime={isFirstTime.data}/>
                                {children}
                            </SidebarInset>
                        </main>
                    </>
                )}


                        </SessionContext.Provider>
               
            </SidebarProvider>
        </CompanyContext>
    );
}
