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
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";


export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {
    const queryClient = new QueryClient()
    const [isFirstTime, setIsFirstTime] = useState<boolean>(true);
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

    useEffect(() => {
        if (data) {

            CheckFirstTime(data).then((res) => {
                setIsFirstTime(res);

                if (!res) {
                    GetCompanyData(data.user.id).then((res) => {
                        setTitle(res?.title);
                        setPublicUrl(res?.image);
                    });
                }

            });

            // Check if session has expired
            const isExpired = dayjs(data.expires).isBefore(dayjs());
            if (isExpired) return redirect('/auth');
        }
    }, [data, id, pathname]);

    return (

        <CompanyContext value={{title, publicUrl}}>
            <SidebarProvider className="w-full h-full " defaultOpen={false}>
                <QueryClientProvider client={queryClient}>
                    {status === 'loading' ? (
                        <Loading/>
                    ) : status === 'authenticated' && (
                        <>
                            <DashSidebar/>
                            <main className="w-full h-full px-5 ">
                                <SidebarInset className="">
                                    <DashNavbar isFirstTime={isFirstTime}/>
                                    {children}
                                </SidebarInset>
                            </main>
                        </>
                    )}
                    <ReactQueryDevtools/>
                </QueryClientProvider>

            </SidebarProvider>
        </CompanyContext>
    );
}
