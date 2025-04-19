'use client'

import Loading from "@/app/loading";
import {useContext, useEffect} from "react";

import {useRouter} from "next/navigation";
import {SessionContext} from "@/app/GlobalContext/sessionContext";

const Page = () => {
    const userData = useContext(SessionContext)
    const router = useRouter()
    useEffect(() => {
        router.replace(`/dashboard/${userData?.session?.user.id}`)
    }, [router, userData.session, userData?.session?.user.id]);
    return <Loading/>
};

export default Page;






