'use client';

import {useContext} from "react";
import {SessionContext} from "next-auth/react";
import {getProducts} from "@/app/stripe/stripe";
import {ProductCard, ProductsInterface} from "@/components/cards/ProductCard";
import {useQuery} from "@tanstack/react-query";
import {ProductShopCartSkel} from "@/components/skeleton/ProductShopCartSkel";

const Page = () => {
    // const [products, setProducts] = useState<(CustomProductsInterface | undefined)[]>([]);
    const userData = useContext(SessionContext);


    const {data, isPending} = useQuery({
        queryKey: ['products'],
        queryFn: () => getProducts(),
        staleTime: 1000 * 60 * 10
    })


    return (
        <section
            className="w-full h-full bg-sidebar grid gap-16 lg:grid-cols-3 py-5 md:grid-cols-2 sm:grid-cols-1 ">
            {isPending ?
                <ProductShopCartSkel/> : data?.map((p: ProductsInterface | undefined, index) => (
                    <ProductCard key={index} {...p} userId={userData?.data?.user.id}/>
                ))}

        </section>
    );
};

export default Page;
