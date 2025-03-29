'use client';
import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";

import {useEffect, useState} from "react";
import {getPrice, getPriceId} from "@/app/stripe/stripe";
import {Skeleton} from "@/components/ui/skeleton";
import CheckoutButton from "@/components/Buttons/CheckoutButton";
import {Badge} from "@/components/ui/badge";
import Image from "next/image";


interface CartProps {
    product_id: string;
    product_name: string;
    product_description: string | null;
    product_imageUrl: string[] | undefined;
    product_status: 'pending' | 'submitted' | 'cancelled';
    MonthPrice: number | null;
    YearPrice: number | null;
    userId: string | undefined;
}

export const ProductCart = ({
                                product_imageUrl = [],
                                product_description,
                                product_id,
                                product_status,


                                product_name,
                            }: CartProps) => {
    const [price, setPrice] = useState<number | null | undefined>(null);
    const [period, setPeriod] = useState<'month' | 'year'>("month"); // default to "month"
    const [loading, setLoading] = useState<boolean>(false);
    const [priceId, setPriceId] = useState<string | undefined>('')

    useEffect(() => {
        const fetchPrice = async () => {
            setLoading(true);
            const fetchedPrice = await getPrice(product_id, period);
            setPrice(fetchedPrice.Price);
            setLoading(false);
        };
        const getprId = async () => {
            const priceId = await getPriceId(product_id, period);
            setPriceId(priceId);
        }


        fetchPrice();
        getprId()
    }, [period, product_id]);

    return (
        <Card className="grid grid-cols-3 w-full px-3 py-5  mx-auto relative">
            <Badge
                className={`absolute top-5 right-5 ${product_status === 'pending' ? 'text-badge-text-pending bg-badge-bg-pending' : product_status === 'cancelled' ? 'text-badge-text-cancelled bg-badge-bg-cancelled' : 'text-badge-text-submitted bg-badge-bg-submitted'}`}>{product_status}</Badge>
            <CardHeader className="relative w-40 h-full flex justify-center">
                {/*<div className='w-full h-full  mx-auto relative'>*/}
                {/*    {product_imageUrl.length > 0 ? (*/}
                {/*        product_imageUrl.map((image, index) => (*/}
                {/*            <Image src={image} key={index} alt={product_name} layout="fill" objectFit="cover"/>*/}
                {/*        ))*/}
                {/*    ) : (*/}
                {/*        <Skeleton className='w-full h-full'/>*/}
                {/*    )}*/}


                {/*</div>*/}
                {product_imageUrl ? <Image src={product_imageUrl} alt={product_name} fill/> : <Skeleton/>}

                {/*<Image src={product_imageUrl[0]} alt={product_name} layout="fill" objectFit="cover"/>*/}
            </CardHeader>
            <CardContent className="space-y-3">
                <h1 className="text-3xl font-bold">{product_name}</h1>
                <p className="text-sm text-slate-500">{product_description}</p>
                <div>
                    <h2 className="flex gap-3 items-center">
                        Subscription period:
                        <Select onValueChange={setPeriod} defaultValue="month">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Period"/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="month">Monthly</SelectItem>
                                <SelectItem value="year">Yearly</SelectItem>
                            </SelectContent>
                        </Select>
                    </h2>
                    <h1>Price: {loading ? "Loading..." : price ? `${(price / 100).toFixed(2)}$` : "Not available"}</h1>

                </div>
            </CardContent>
            {product_status == 'pending' && (
                <CardFooter className=' flex items-center'>

                    {!priceId && !price && loading ? <Skeleton className='w-20 h-10'/> :
                        <CheckoutButton price_id={priceId}/>}
                </CardFooter>
            )}
        </Card>
    );
};
