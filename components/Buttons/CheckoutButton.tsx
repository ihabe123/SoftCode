'use client'

import {Button} from "@/components/ui/button";
import {useContext} from "react";
import {SessionContext} from "@/app/GlobalContext/sessionContext";

// const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!);


const CheckoutButton = ({price_id, loading}: { price_id: string | undefined, loading?: boolean }) => {
    const userData = useContext(SessionContext)

    const finalUrl = `/api/checkout_sessions?userId=${userData?.session?.user.id}&name=${userData?.session?.user.user_metadata.name}&email=${userData?.session?.user.email}&priceId=${price_id}`
    return (
        <form action={finalUrl} method='POST'>
            <Button type='submit' size='lg' loading={loading}>Buy Now</Button>
        </form>
    );
};

export default CheckoutButton;
