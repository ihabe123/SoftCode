'use client'
import {useContext, useEffect} from "react";
import {SessionContext} from "next-auth/react";
import {GetBusket} from "@/app/supabase/products";
import {ProductCart} from "@/components/cards/ProductCart";
import supabase from "@/app/supabase/supabase.configuration";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {ProductCardSkel} from "@/components/skeleton/ProductCardSkel";

const page = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const userData = useContext(SessionContext)


    // eslint-disable-next-line react-hooks/rules-of-hooks
    const queryClient = useQueryClient()
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const {data, isPending} = useQuery({
        queryKey: ['busket'],
        queryFn: () => GetBusket(userData?.data?.user.id as string)
    })
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {

        supabase.channel('track_busket').on('postgres_changes', {
            event: '*',
            table: 'busket',
            schema: 'public'

        }, (payload) => {
            queryClient.invalidateQueries({queryKey: ['busket']});
            queryClient.invalidateQueries({queryKey: ['busketItems']});
            // GetBusket(userData?.data?.user.id as string).then((res) => {
            //     setProducts(res)
            // })
        }).subscribe()


    }, [userData?.data?.user.id]);

    return (
        <section className='w-full min-h-screen bg-sidebar p-3'>
            <div className='space-y-4 my-4'>

                <h1 className='text-3xl font-bold'>Hi {userData?.data?.user.name} !</h1>
                <p>You have {data?.length} items in your cart. Ready to check out?</p>
            </div>
            <main className='w-full h-full '>
                {isPending ? <ProductCardSkel/> : data?.map((p, index) => (
                    <ProductCart key={index} {...p} product_imageUrl={p.product_imageUrl}
                                 userId={userData?.data?.user.id}/>))}


            </main>


        </section>
    )
}
export default page;