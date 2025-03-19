import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import Image from "next/image";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Button} from "@/components/ui/button";
import {ProductsInterface} from "@/components/cards/ProductCard";

export const ProductCart = ({

                                name,
                                slogan,
                                imageUrl,


                            }: ProductsInterface) => {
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
                <Button size='lg'>Buy Now</Button>
            </CardFooter>

        </Card>
    );
};