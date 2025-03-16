'use client'
import {Button} from "@/components/ui/button";
import {SessionContext, signOut} from "next-auth/react";
import {useContext, useEffect, useState} from "react";
import {Skeleton} from "@/components/ui/skeleton";
import {GetCompanyLogo, GetCompanyTitle} from "@/app/supabase/companies";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {SaveCompanyData} from "@/app/cookies/WriteData";

export const DashNavbar = ({isFirstTime = false}: { isFirstTime: boolean | undefined }) => {
    const userData = useContext(SessionContext)
    const [loading, setLoading] = useState(false)

    const [name, setName] = useState<string | null>(null)
    const [logo, setLogo] = useState<string | null>(null)
    const pathname = usePathname();
    const id = pathname.split("/")[2];
    useEffect(() => {

        if (!isFirstTime && userData?.data?.user) {


            GetCompanyTitle(userData?.data?.user.id)
                .then((name) => setName(name))
            GetCompanyLogo(userData.data.user.id)
                .then((logo) => setLogo(logo))


        }
        if (name && logo) {
            SaveCompanyData(name, logo);
        }

    }, [userData, isFirstTime, id]);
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
                    signOut({callbackUrl: '/auth'})
                }} loading={loading}>
                    SignOut
                </Button>

            </div>


        </header>
    );
};