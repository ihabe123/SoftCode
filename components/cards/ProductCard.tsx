'use client'
import {Card, CardContent, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Skeleton} from "@/components/ui/skeleton";
import {AddToCart} from "@/app/supabase/products";
import {toast} from "sonner";
import Image from "next/image";
import Link from "next/link";


export interface ProductsInterface {

    product_id?: string,
    userId: string | undefined,
    product_name?: string,
    product_description?: string | null,
    product_imageUrl?: string[],
    MonthPrice?: number | null,
    YearPrice?: number | null


}

export const ProductCard = ({
                                product_id,
                                product_description,
                                product_name,
                                product_imageUrl,
                                MonthPrice,
                                YearPrice,

                                userId,

                            }: ProductsInterface) => {


    async function PutCart() {
        if (!product_imageUrl?.length) return;
        await Promise.all(product_imageUrl.map(async (image) => {
            const error = await AddToCart(userId, product_id)
            if (error) {
                toast.error(error.message)
            } else {
                toast.success('Success: products insered successfully')
            }
        }))

    }

    if (!product_imageUrl?.length) return;
    return (

        <Card className="min-w-[350px]  shadow-lg rounded-2xl overflow-hidden p-4">


            <CardHeader className="p-4">
                <div className='w-full h-52  mx-auto relative'>
                    {product_imageUrl.length > 0 ? (
                        product_imageUrl.map((image, index) => (
                            <Image src={image} key={index} alt={product_name as string} layout="fill"
                                   objectFit='contain' className="rounded-xl"/>
                        ))
                    ) : (
                        <Skeleton className='w-full h-full'/>
                    )}


                </div>


                <CardTitle className="text-2xl font-semibold">{!product_name ?
                    <Skeleton className='w-1/2 h-5'/> : product_name}</CardTitle>

            </CardHeader>

            <CardContent className="p-4">

                <div className="flex items-center justify-evenly space-x-4 ">

                    <h2 className="text-xl font-bold text-green-600">{!MonthPrice ?
                        <Skeleton className='w-10 h-5'/> : (MonthPrice / 100).toFixed(2)}$/month</h2>
                    <span className="text-sm text-gray-500">or</span>
                    <h2 className="text-xl font-bold text-green-600">{!YearPrice ?
                        <Skeleton className='w-10 h-5'/> : (YearPrice / 100).toFixed(2)}$/year</h2>
                </div>

                <span className="text-gray-700 mt-2 ">
                    {!product_description ? <Skeleton className='w-full h-20'/> : product_description}
                </span>

            </CardContent>

            <CardFooter className="p-4">
                <Button className="w-full  transition" asChild><Link href={`product/${product_id}`}>See more</Link></Button>
            </CardFooter>
        </Card>

    );
};