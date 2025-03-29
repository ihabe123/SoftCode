'use client';

import {useContext, useEffect, useState} from "react";
import {SessionContext} from "next-auth/react";
import {CustomProductsInterface, getProducts} from "@/app/stripe/stripe";
import {ProductCard} from "@/components/cards/ProductCard";

const Page = () => {
    const [products, setProducts] = useState<(CustomProductsInterface | undefined)[]>([]);
    const userData = useContext(SessionContext);

    useEffect(() => {
        const fetchProducts = async () => {
            const pr = await getProducts();
            setProducts(pr);
        };
        fetchProducts();
    }, []);

    return (
        <section
            className="w-full h-full bg-sidebar grid gap-16 lg:grid-cols-3 py-5 md:grid-cols-2 sm:grid-cols-1 ">
            {products?.map((p, index) => (
                <ProductCard key={index} {...p} userId={userData?.data?.user.id}/>
            ))}
        </section>
    );
};

export default Page;
