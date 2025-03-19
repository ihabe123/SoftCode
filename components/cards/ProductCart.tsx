'use client'
import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import Image from "next/image";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {ProductsInterface} from "@/components/cards/ProductCard";
import {loadStripe} from "@stripe/stripe-js";
import {useState} from "react";
import CheckoutButton from "@/components/Buttons/CheckoutButton";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!);
export const ProductCart = ({

                                name,
                                slogan,
                                imageUrl,


                            }: ProductsInterface) => {
    const [loading, setLoading] = useState(false);

    const handleCheckout = async () => {
        const stripe = await stripePromise;

        const response = await fetch('/api/checkout', {
            method: 'POST',
        });

        const session = await response.json();

        // Redirect to Stripe Checkout
        const result = await stripe?.redirectToCheckout({
            sessionId: session.id,
        });

        if (result?.error) {
            console.error(result.error.message);
        }
    };

    return (
        <Card className=' flex px-3 py-5 items-center w-fit mx-auto'>
            <CardHeader className='relative w-40 h-full flex '>
                <Image src={imageUrl} alt='next' fill/>
            </CardHeader>
            <CardContent className='space-y-3'>
                <h1 className='text-3xl font-bold'>{name}</h1>
                <p className='text-sm text-slate-500'>{slogan} </p>
                <div>
                    <h2 className='flex gap-3 items-center'>Subscription period:
                        <Select>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="period"/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="month">Monthly</SelectItem>

                                <SelectItem value="yaer">Yearly</SelectItem>
                            </SelectContent>
                        </Select>
                    </h2>

                </div>
            </CardContent>
            <CardFooter>
                <CheckoutButton/>

            </CardFooter>

        </Card>
    );
};