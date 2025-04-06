'use client'
import React, {useEffect, useState} from "react";
import {SidebarInset, SidebarProvider} from "@/components/ui/sidebar";
import {DashSidebar} from "@/components/sidebar/DashSidebar";
import {useSession} from "next-auth/react";
import {redirect, usePathname} from "next/navigation";
import Loading from "@/app/loading";
import dayjs from "dayjs";
import {DashNavbar} from "@/components/navbar/DashNavbar";
import {CheckFirstTime, GetCompanyData} from "@/app/supabase/companies";
import {CompanyContext} from "@/app/GlobalContext/user.context";
import {useQuery} from "@tanstack/react-query";


export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {


    const [title, setTitle] = useState<string | undefined>(undefined);
    const [publicUrl, setPublicUrl] = useState<string | undefined>(undefined);
    const pathname = usePathname();
    const id = pathname.split("/")[2];
    const {status, data} = useSession({
        required: true,
        onUnauthenticated() {
            redirect('/auth');
        },
    });
    const isFirstTime = useQuery({
        queryKey: ['isFirstTime'],
        queryFn: () => CheckFirstTime(data),
        enabled: !!data?.user.id,
        staleTime: Infinity,

    })
    const CompanyData = useQuery({
        queryKey: ['companyData'],
        queryFn: () => GetCompanyData(data?.user.id),
        enabled: !!data?.user.id && isFirstTime.data === false,
        staleTime: Infinity


    })

    useEffect(() => {
        if (isFirstTime.data === true) {
            redirect(`/dashboard/${data?.user.id}/complete-login`)
        }
        if (CompanyData.isSuccess) {
            setTitle(CompanyData.data.title);
            setPublicUrl(CompanyData.data.image);
        }
    }, [CompanyData.data, CompanyData.isSuccess, data?.user.id, isFirstTime.data]);

    useEffect(() => {
        if (data) {

            const isExpired = dayjs(data.expires).isBefore(dayjs());
            if (isExpired) return redirect('/auth');
        }
    }, [data, id, pathname]);

    return (

        <CompanyContext value={{title, publicUrl}}>
            <SidebarProvider className="w-full h-full " defaultOpen={false}>

                {status === 'loading' ? (
                    <Loading/>
                ) : status === 'authenticated' && (
                    <>
                        <DashSidebar/>
                        <main className="w-full h-full px-5 ">
                            <SidebarInset className="">
                                <DashNavbar isFirstTime={isFirstTime.data}/>
                                {children}
                            </SidebarInset>
                        </main>
                    </>
                )}


            </SidebarProvider>
        </CompanyContext>
    );
}
