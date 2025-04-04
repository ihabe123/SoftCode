'use client';
import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";

import {useState} from "react";
import {getPriceId} from "@/app/stripe/stripe";
import {Skeleton} from "@/components/ui/skeleton";
import CheckoutButton from "@/components/Buttons/CheckoutButton";
import {Badge} from "@/components/ui/badge";
import Image from "next/image";
import {BusketInt} from "@/app/interfaces/busket";
import {Button} from "@/components/ui/button";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from "@/components/ui/alert-dialog";
import {DeleteProductFromBusket} from "@/app/supabase/products";
import {toast} from "sonner";
import {useQuery} from "@tanstack/react-query";


export const ProductCart = ({
                                product_imageUrl,
                                product_slogan,
                                userId,
                                product_MonthlyPrice,
                                product_YearlyPrice,
                                product_description,
                                product_id,
                                product_status,

                                product_name,
                            }: BusketInt) => {

    const [period, setPeriod] = useState<'month' | 'year'>("month"); // default to "month"
    const [loading, setLoading] = useState<boolean>(false);
    const [priceId, setPriceId] = useState<string | undefined>('')
    const PriceData = useQuery({
        queryKey: ['price', period],
        queryFn: () => getPriceId(product_id, period),


    })
    // useEffect(() => {
    //
    //
    //     const getprId = async () => {
    //         const priceId = await getPriceId(product_id, period);
    //         setPriceId(priceId);
    //     }
    //
    //
    //     getprId()
    // }, [period, product_id]);

    return (
        <Card className="grid grid-cols-3 w-full px-3 py-5  mx-auto relative">
            <Badge
                className={`absolute top-5 right-5 ${product_status === 'pending' ? 'text-badge-text-pending bg-badge-bg-pending' : product_status === 'closed' ? 'text-badge-text-cancelled bg-badge-bg-cancelled' : 'text-badge-text-submitted bg-badge-bg-submitted'}`}>{product_status}</Badge>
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
                        <Select onValueChange={(e: 'month' | 'year') => {
                            setPeriod(e);
                            // PriceData.refetch()
                        }} defaultValue="month">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Period"/>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="month">Monthly</SelectItem>
                                <SelectItem value="year">Yearly</SelectItem>
                            </SelectContent>
                        </Select>
                    </h2>
                    <h1>Price: {PriceData.isPending ? "Loading..." : period === 'month' ? product_MonthlyPrice.toFixed(2) : product_YearlyPrice.toFixed(2)}</h1>
                </div>
            </CardContent>

            <CardFooter className=' flex items-center gap-4'>
                {product_status == 'pending' &&
                    <CheckoutButton price_id={PriceData.data} loading={PriceData.isPending}/>}

                {!priceId && loading && <Skeleton className='w-20 h-10'/>}
                {product_status === 'pending' && <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button size='lg' variant='destructive'
                                loading={PriceData.isPending}>Cancel</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                you may need this app
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>


                            <AlertDialogAction onClick={async () => {
                                const error = await DeleteProductFromBusket(userId, product_id)
                                if (error) toast.error(`permission denied : ${error.message}`);
                                toast.success(`${product_name} has been deleted successfully`)
                            }}>Delete from busket</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>}


            </CardFooter>


        </Card>
    );
};
