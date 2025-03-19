'use client'
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import Image from "next/image";
import {Skeleton} from "@/components/ui/skeleton";
import {AddToCart} from "@/app/supabase/products";
import {toast} from "sonner";

export interface ProductsInterface {

    id: string,
    userId: string | undefined,
    name: string,
    slogan: string,
    description: string,
    imageUrl: string,
    MonthPrice: number,
    YearPrice: number


}

export const ProductCard = ({
                                name,
                                slogan,
                                description,
                                MonthPrice,
                                YearPrice,
                                imageUrl,
                                userId,
                                id
                            }: ProductsInterface) => {
    async function PutCart() {
        const error = await AddToCart(userId as string, id);
        if (error) {
            toast.error(error.message)
        } else {
            toast.success('Success: products insered successfully')
        }
    }

    return (

        <Card className="min-w-[350px]  shadow-lg rounded-2xl overflow-hidden p-4">

            <div className="relative w-full h-48 border-b p-2">
                {!imageUrl ? <Skeleton className='w-full h-full'/> : <Image src={imageUrl} alt={name} fill/>}
            </div>

            <CardHeader className="p-4">
                <CardTitle className="text-2xl font-semibold">{!name ?
                    <Skeleton className='w-1/2 h-5'/> : name}</CardTitle>
                <CardDescription className="text-sm text-gray-500">
                    {!slogan ? <Skeleton className='w-full h-5'/> : name}
                </CardDescription>
            </CardHeader>

            <CardContent className="p-4">
                {!MonthPrice && !YearPrice ? <Skeleton className='w-full h-10'/> :
                    <div className="flex items-center justify-evenly space-x-4 ">

                        <h2 className="text-xl font-bold text-green-600">{MonthPrice}$/month</h2>
                        <span className="text-sm text-gray-500">or</span>
                        <h2 className="text-xl font-bold text-green-600">{YearPrice}$/year</h2>
                    </div>
                }
                <p className="text-gray-700 mt-2 ">
                    {!description ? <Skeleton className='w-full h-20'/> : description}
                </p>

            </CardContent>

            <CardFooter className="p-4">
                <Button className="w-full  transition" onClick={PutCart}>Add to Cart</Button>
            </CardFooter>
        </Card>

    );
};