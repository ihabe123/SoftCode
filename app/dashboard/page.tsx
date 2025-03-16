'use client'

import Loading from "@/app/loading";
import {useContext, useEffect} from "react";

import {useRouter} from "next/navigation";
import {SessionContext} from "next-auth/react";

const Page = () => {
    const userData = useContext(SessionContext)
    const router = useRouter()
    useEffect(() => {
        router.replace(`/dashboard/${userData?.data?.user.id}`)
    }, [router, userData?.data?.user]);
    return <Loading/>
};

export default Page;






