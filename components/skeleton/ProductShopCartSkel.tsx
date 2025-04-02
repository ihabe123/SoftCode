import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import {Skeleton} from "@/components/ui/skeleton";

export const ProductShopCartSkel = () => {
    return (
        <Card>
            <CardHeader className='gap-3'>

                <Skeleton className='w-full h-56'/>
                <Skeleton className='w-1/2 h-8'/>
            </CardHeader>
            <CardContent>
                <Skeleton className='w-full h-16'/>
            </CardContent>
            <CardFooter>
                <Skeleton className='w-full h-9'/>
            </CardFooter>
        </Card>
    );
};