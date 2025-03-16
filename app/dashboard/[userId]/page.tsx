'use client'
import {useContext, useEffect} from "react";

import {redirect, useParams} from "next/navigation";
import {CheckFirstTime} from "@/app/supabase/companies";
import {SessionContext} from "next-auth/react";

const page = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const {userId} = useParams()
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const data = useContext(SessionContext);
    
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        if (data?.data?.user) {

            CheckFirstTime(data.data).then((res) => {
                if (res) {
                    redirect(`/dashboard/${data.data?.user.id}/complete-login`)
                }
            })
        }
    }, [data?.data]);

    return (
        <section className='flex  w-full justify-center  min-h-[calc(100vh-70px)]  bg-sidebar '>

            <h1 className='text-4xl font-bold'> Welcome <span className='capitalize'>{data?.data?.user?.name}</span>
            </h1>
            <p>{data?.data?.user.id}</p>
        </section>
    )
}
export default page;