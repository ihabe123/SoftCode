'use client';


import {useSearchParams} from "next/navigation";
import {useContext, useEffect, useState} from "react";
import {getCheckoutDetails, getProductIdWithSession} from "@/app/stripe/stripe";
import {SessionContext} from "next-auth/react";
import {ActivationKeyInt, getActivationKeyDetails} from "@/app/supabase/products";
import {ActivationShowCard} from "@/components/cards/ActivationShowCard";
import { useQuery } from "@tanstack/react-query";

const SuccessPage = () => {
    const userData = useContext(SessionContext);
    const params = useSearchParams();
    const sessionId = params.get('sessionId');
    const [product, setProduct] = useState<ActivationKeyInt [] | undefined>([])
    const [checkout, setCheckout] = useState('')
    const data = useQuery({
        queryKey: ['getProductIdWithSession', sessionId],
        queryFn: async () => {
            const res = await getCheckoutDetails(sessionId as string);
            return res;
        },
        enabled: !!sessionId,
    })
    useEffect(() => {
        getProductIdWithSession(sessionId as string).then(async (res) => {

            const d = await getActivationKeyDetails(userData?.data?.user.id as string, res.productIds?.toString() as string);
            setProduct(d);


        })
    }, [sessionId, userData?.data?.user.id])

    return (
        <section className="w-full h-screen bg-sidebar">
            <h1 className="text-4xl font-bold">Thank you for your Purchase! </h1>
            {product?.map((product, index) => <ActivationShowCard {...product} key={index}/>)}
        </section>
    );
};

export default SuccessPage;
