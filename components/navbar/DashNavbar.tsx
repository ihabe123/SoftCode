'use client'
import {Button} from "@/components/ui/button";
import {SessionContext, signOut} from "next-auth/react";
import {useContext, useEffect, useState} from "react";
import {Skeleton} from "@/components/ui/skeleton";

import Image from "next/image";
import {usePathname, useRouter} from "next/navigation";
import {SaveCompanyData} from "@/app/cookies/WriteData";
import {ShoppingCart} from "lucide-react";
import {CompanyContext} from "@/app/GlobalContext/user.context";
import supabase from "@/app/supabase/supabase.configuration";
import {GetBusket} from "@/app/supabase/products";


export const DashNavbar = ({isFirstTime}: { isFirstTime: boolean | undefined }) => {
    const userData = useContext(SessionContext)
    const companyData = useContext(CompanyContext)
    const [loading, setLoading] = useState(false)
    const [busket, setBusket] = useState<number | undefined>(0)
    const router = useRouter()
    const [name, setName] = useState<string | undefined>(undefined)
    const [logo, setLogo] = useState<string | undefined>(undefined)
    const pathname = usePathname();
    const id = pathname.split("/")[2];


    useEffect(() => {

        if (!isFirstTime && userData?.data?.user) {


            setLogo(companyData?.publicUrl);
            setName(companyData?.title)
            GetBusket(userData?.data?.user.id as string).then((res) => setBusket(res?.length))

            supabase
                .channel("track_busket")
                .on(
                    "postgres_changes",
                    {schema: "public", table: "busket", event: "*"},
                    (payload) => {
                        GetBusket(userData?.data?.user.id as string).then((res) => setBusket(res?.length))

                    }
                )
                .subscribe()

        }
        if (name && logo) {
            SaveCompanyData(name, logo);
        }

    }, [userData, isFirstTime, id, name, logo, companyData?.publicUrl, companyData?.title]);
    return (
        <header
            className={`w-full py-5  h-[70px]  items-center bg-sidebar  flex  px-16 ${!isFirstTime ? 'justify-between' : 'justify-end'}`}>
            {!isFirstTime && <h1 className='font-bold text-xl flex items-center gap-3'>
                {logo ? <Image src={logo} alt='lgogo' width={40} height={40} loading='lazy'/> :
                    <Skeleton className='w-10 h-10'/>}
                {name ? name : <Skeleton className='w-28 h-7'/>}
            </h1>}
            <div className={`flex items-center justify-between gap-5 `}>


                <Button onClick={() => {
                    setLoading(true);
                    signOut({callbackUrl: '/sign-in'})
                }} loading={loading}>
                    SignOut
                </Button>

                <Button variant='ghost' size='icon' className='relative' onClick={() => {
                    router.push(`/dashboard/${userData?.data?.user.id}/cart`)
                }}>
                    <ShoppingCart/>
                    <div
                        className='absolute -bottom-2 bg-black dark:bg-white text-white dark:text-black w-5 h-5 -right-2 rounded-full'>{busket}</div>
                </Button>


            </div>


        </header>
    );
};