'use client'
import {useContext, useEffect} from "react";

import {redirect, useParams} from "next/navigation";
import {CheckFirstTime} from "@/app/supabase/companies";
import {SessionContext} from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { get } from "http";
import { getPurchasedProduct } from "@/app/supabase/products";
import AppPurchasedCard from "@/components/cards/AppPurchasedCard";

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
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const {data:PurchasedApps} = useQuery({
        queryKey:['purchasedApps'],
        queryFn: ()=> getPurchasedProduct(userId?.toString()),
    })

    return (
        <section className='   w-full border  min-h-[calc(100vh-70px)]  bg-sidebar '>

            <h1 className='text-4xl font-bold'> Welcome <span className='capitalize'>{data?.data?.user?.name}</span>
            </h1>
            <p>{data?.data?.user.id}</p>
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