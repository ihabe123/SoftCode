import {NextRequest, NextResponse} from "next/server";
import Stripe from "stripe";
import supabase from "@/app/supabase/supabase.configuration";
import {generateKey} from "@/app/supabase/key";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2025-02-24.acacia',
});

export async function POST(req: NextRequest) {
    const sig = req.headers.get("stripe-signature");
    const endpointSecret = process.env.STRIPE_WEBHOOK_KEY!;
    let event;

    try {
        const body = await req.text();
        event = stripe.webhooks.constructEvent(body, sig!, endpointSecret);
    } catch (err) {
        console.error("❌ Webhook signature verification failed.", err);
        return new NextResponse("Webhook signature verification failed", {status: 400});
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        const name = session.metadata?.name;
        const email = session.metadata?.email;
        const subscriptionId = session.subscription as string;

        if (!userId) {
            console.error("⚠️ No userId found in metadata");
            return new NextResponse("No userId found", {status: 400});
        }

        try {
            // Fetch the subscription to get the product ID
            const subscription = await stripe.subscriptions.retrieve(subscriptionId);
            const productId = subscription.items.data[0].price.product;
            const currentPeriodStart = subscription.current_period_start;
            const interval = subscription.items.data[0].plan.interval;
            const currentPeriodEnd = subscription.current_period_end;

            // Insert subscription into Supabase
            const {error} = await supabase.from("subscriptions").insert([
                {
                    userId,
                    name,
                    email,
                    start: new Date(currentPeriodStart * 1000).toISOString(),
                    period: interval,
                    end: new Date(currentPeriodEnd * 1000).toISOString(),
                    product_id: productId,
                    activation_key: generateKey(userId)
                },
            ]);

            if (error) {
                console.error("❌ Error inserting subscription:", error);
                return new NextResponse(`Supabase Error: ${error.message}`, {status: 500});
            }

            // Update busket status
            const {error: updateError} = await supabase.from("busket")
                .update({status: "submitted"})
                .match({userId, productId: productId});

            if (updateError) {
                console.error("❌ Error updating busket:", updateError);
                return new NextResponse(`Supabase Error: ${updateError.message}`, {status: 500});
            }

            console.log("✅ Subscription processed successfully for user:", userId);
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error("❌ Error during subscription processing:", error.message);
                return new NextResponse(`Processing Error: ${error.message}`, {status: 500});
            }
        }
    }

    return new NextResponse(JSON.stringify({received: true}), {status: 200});
}
