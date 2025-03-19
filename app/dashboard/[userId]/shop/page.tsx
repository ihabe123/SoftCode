'use client'
import {useContext, useEffect, useState} from "react";
import {GetProducts} from "@/app/supabase/products";
import {ProductCard, ProductsInterface} from "@/components/cards/ProductCard";
import {SessionContext} from "next-auth/react";

const page = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [products, setProducts] = useState<ProductsInterface[]>()
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const userData = useContext(SessionContext)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        GetProducts().then((products) => setProducts(products))
    }, []);
    return (
        <section className='w-full h-full bg-sidebar grid gap-16 grid-cols-3 py-5'>

            {products?.map((p, index) => (<ProductCard key={index} {...p} userId={userData?.data?.user.id}/>))}

        </section>
    )
}
export default page;