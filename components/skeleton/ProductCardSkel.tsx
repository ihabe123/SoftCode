import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import {Skeleton} from "@/components/ui/skeleton";

export const ProductCardSkel = () => {
    return (
        <Card className="grid grid-cols-3 w-full px-3 py-5  mx-auto relative h-48">
            <CardHeader className="relative w-40 h-full flex justify-center">


                {/*</div>*/}
                <Skeleton className='w-32 h-full border-xl'/>

                {/*<Image src={product_imageUrl[0]} alt={product_name} layout="fill" objectFit="cover"/>*/}
            </CardHeader>
            <CardContent className="space-y-3">

                <Skeleton className='w-1/3 h-7'/>
                <Skeleton className='w-1/2 h-7'/>
                <div>
                    <h2 className="flex gap-3 items-center">
                        Subscription period:
                        <Skeleton className='w-1/2 h-10'/>
                    </h2>
                    <h1 className='flex gap-3 items-center'>Price: <Skeleton className='w-1/4 h-5'/></h1>

                </div>
            </CardContent>

            <CardFooter className=' flex items-center'>

                <Skeleton className='w-1/2 h-10'/>
            </CardFooter>

        </Card>
    );
};