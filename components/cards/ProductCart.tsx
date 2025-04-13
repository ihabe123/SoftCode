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
                                closed_at,
                                created_at,

                                product_name,
                            }: BusketInt) => {

    const [period, setPeriod] = useState<'month' | 'year'>("month"); // default to "month"


    const PriceData = useQuery({
        queryKey: ['price', period],
        queryFn: () => getPriceId(product_id, period),


    })


    return (
        <Card className="grid grid-cols-3  w-full px-3 py-5  mx-auto relative">
            <Badge
                className={`absolute top-5 right-5 ${product_status === 'pending' ? 'text-badge-text-pending bg-badge-bg-pending' : product_status === 'closed' ? 'text-badge-text-cancelled bg-badge-bg-cancelled' : 'text-badge-text-submitted bg-badge-bg-submitted'}`}>{product_status}</Badge>
            <CardHeader className="relative md:w-40 w-26 h-full flex justify-center">

                {product_imageUrl ? <Image src={product_imageUrl} alt={product_name} fill objectFit="contain" /> : <Skeleton/>}

            </CardHeader>
            <CardContent className="space-y-3">
                <h1 className="md:text-3xl font-bold text-2xl">{product_name}</h1>
                <p className="text-sm text-slate-500">{product_description}</p>
                <div>
                    <h2 className="flex gap-3 items-center w-full">
                        Subscription period:
                        <Select onValueChange={(e: 'month' | 'year') => {
                            setPeriod(e);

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

                {!PriceData.data && <Skeleton className='w-20 h-10'/>}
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
                                if (error) toast.error(`permission denied : ${error}`);
                                toast.success(`${product_name} has been deleted successfully`)
                            }}>Delete from busket</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>}


            </CardFooter>


        </Card>
    );
};
