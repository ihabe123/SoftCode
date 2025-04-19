'use client'
import {useContext, useEffect} from "react";

import {redirect, useParams} from "next/navigation";
import {CheckFirstTime} from "@/app/supabase/companies";

import { useQuery } from "@tanstack/react-query";
import { get } from "http";
import { getPurchasedProduct } from "@/app/supabase/products";
import AppPurchasedCard from "@/components/cards/AppPurchasedCard";
import { SessionContext } from "@/app/GlobalContext/sessionContext";

const page = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const {userId} = useParams()
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const data = useContext(SessionContext);
    
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        if (data?.session?.user) {

            CheckFirstTime(data.session).then((res) => {
                if (res) {
                    redirect(`/dashboard/${data.session?.user.id}/complete-login`)
                }
            })
        }
    }, [data?.session]);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const {data:PurchasedApps} = useQuery({
        queryKey:['purchasedApps'],
        queryFn: ()=> getPurchasedProduct(userId?.toString()),
    })

    return (
        <section className='   w-full px-4  min-h-[calc(100vh-70px)]  bg-sidebar '>

            <h1 className='text-4xl font-bold'> Welcome <span className='capitalize'>{data?.session?.user?.user_metadata.name}</span>
            </h1>
            <p>{data?.session?.user.id}</p>
            <main className=" p-5 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4    w-full h-full ">
          {PurchasedApps?.map((app,index) => {
            return (
                <AppPurchasedCard data={app} key={index} />
            )
          })}
            </main>
        </section>
    )
}
export default page;