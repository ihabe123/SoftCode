'use client'
import {Card, CardHeader} from "@/components/ui/card";
import {ActivationKeyInt} from "@/app/supabase/products";
import {Skeleton} from "@/components/ui/skeleton";

export const ActivationShowCard = ({
                                       name,
                                       activation_key,
                                       end,
                                       start,
                                       userId,
                                       period, product_id
                                   }: ActivationKeyInt) => {


    return (
        <Card>
            <CardHeader>
                <Skeleton className='w-40 h-40'/>
                <div>
                    <h1>{name}</h1>
                </div>
            </CardHeader>

        </Card>
    );
};