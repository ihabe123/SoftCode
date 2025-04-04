'use client'

import {Button} from "@/components/ui/button";
import {useContext} from "react";
import {SessionContext} from "next-auth/react";

// const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!);


const CheckoutButton = ({price_id, loading}: { price_id: string | undefined, loading?: boolean }) => {
    const userData = useContext(SessionContext)

    const finalUrl = `/api/checkout_sessions?userId=${userData?.data?.user.id}&name=${userData?.data?.user.name}&email=${userData?.data?.user.email}&priceId=${price_id}`
    return (
        <form action={finalUrl} method='POST'>
            <Button type='submit' size='lg' loading={loading}>Buy Now</Button>
        </form>
    );
};

export default CheckoutButton;
