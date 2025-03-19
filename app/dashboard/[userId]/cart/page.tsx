'use client'
import {useContext, useEffect, useState} from "react";
import {SessionContext} from "next-auth/react";
import {ProductCart} from "@/components/cards/ProductCart";
import {ProductsInterface} from "@/components/cards/ProductCard";
import {GetProducts} from "@/app/supabase/products";

const page = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const userData = useContext(SessionContext)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [products, setProducts] = useState<ProductsInterface[]>()
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        GetProducts().then((products) => setProducts(products))
    }, []);
    return (
        <section className='w-full min-h-screen bg-sidebar p-3'>
            <div className='space-y-4 my-4'>
                <h1 className='text-3xl font-bold'>Hi {userData?.data?.user.name} !</h1>
                <p>You have {products?.length} items in your cart. Ready to check out?</p>
            </div>
            <main className='w-full h-full '>
                {products?.map((p, index) => (<ProductCart key={index} {...p} userId={userData?.data?.user.id}/>))}
            </main>

        </section>
    )
}
export default page;