'use client'
import {useContext, useEffect, useState} from "react";
import {SessionContext} from "next-auth/react";
import {GetBusket} from "@/app/supabase/products";
import {ProductCart} from "@/components/cards/ProductCart";
import {BusketInt} from "@/app/interfaces/busket";
import {ProductCardSkel} from "@/components/skeleton/ProductCardSkel";

const page = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const userData = useContext(SessionContext)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [products, setProducts] = useState<BusketInt[] | undefined>([])

    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        GetBusket(userData?.data?.user.id as string).then((res) => {
            console.log(res)
            setProducts(res)

        })

    }, [userData?.data?.user.id]);

    return (
        <section className='w-full min-h-screen bg-sidebar p-3'>
            <div className='space-y-4 my-4'>
                <h1 className='text-3xl font-bold'>Hi {userData?.data?.user.name} !</h1>
                <p>You have {products?.length} items in your cart. Ready to check out?</p>
            </div>
            <main className='w-full h-full '>
                {!products ? <ProductCardSkel/> : products?.map((p, index) => (
                    <ProductCart key={index} {...p} product_imageUrl={p.product_imageUrl}
                                 userId={userData?.data?.user.id}/>))}


            </main>


        </section>
    )
}
export default page;