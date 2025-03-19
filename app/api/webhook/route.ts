import {NextRequest, NextResponse} from "next/server";
import Stripe from "stripe";
import supabase from "@/app/supabase/supabase.configuration";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2025-02-24.acacia',
});

export async function POST(req: NextRequest) {
    const sig = req.headers.get("stripe-signature");
    const endpointSecret = process.env.STRIPE_WEBHOOK_KEY!;
    let event;


    const body = await req.text();
    // eslint-disable-next-line prefer-const
    event = stripe.webhooks.constructEvent(body, sig!, endpointSecret);


    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        const name = session.metadata?.name;
        const email = session.metadata?.email;
        const subscriptionId = session.subscription as string;
        const subscription = await stripe.subscriptions.retrieve(subscriptionId);
        const currentPeriodStart = subscription.current_period_start;
        const interval = subscription.items.data[0].plan.interval;
        const currentPeriodEnd = subscription.current_period_end;


        if (!userId) {
            console.error("⚠️ No userId found in metadata");
            return new NextResponse("No userId found", {status: 400});
        }

        try {

            const {error} = await supabase.from("subscriptions").insert([
                {
                    userId: userId,
                    name: name,
                    email: email,
                    start: new Date(currentPeriodStart * 1000).toISOString(),
                    period: interval,
                    end: new Date(currentPeriodEnd * 1000).toISOString(),
                },
            ]);

            if (error) {
                console.error("❌ Error inserting subscription:", error);
                return new NextResponse(`Supabase Error: ${error.message}`, {status: 500});
            }

            console.log(" Subscription is good:", userId);
        } catch (error: never) {
            console.error(" Error during subscription processing:", error);
            return new NextResponse(`Processing Error: ${error.message}`, {status: 500});
        }
    }

    return new NextResponse(JSON.stringify({received: true}), {status: 200});
}
