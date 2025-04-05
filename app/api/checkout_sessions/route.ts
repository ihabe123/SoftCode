import {NextRequest, NextResponse} from 'next/server'
import {headers} from 'next/headers'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: NextRequest) {
    const userId = req.nextUrl.searchParams.get("userId");
    const name = req.nextUrl.searchParams.get("name");
    const email = req.nextUrl.searchParams.get("email");
    const priceId = req.nextUrl.searchParams.get('priceId');

    try {
        const headersList = await headers()
        const origin = headersList.get('origin')


        const user = await stripe.customers.create({
            metadata: {
                name: name!,
                email: email!,
                userId: userId!,
            }
        })


        console.log("User metadata:", user.metadata);


        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price: priceId as string,
                    quantity: 1,
                },
            ],
            mode: 'subscription',

            success_url: `${origin}/dashboard/${userId}/success?sessionId={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/?canceled=true`,
            customer_email: user.metadata.email,
            metadata: {
                userId: user.metadata.userId,
                name: user.metadata.name,
                email: user.metadata.email
            }
        });


        console.log("Session metadata:", session.metadata);

        return NextResponse.redirect(session.url!, 303)
    } catch (err: any) {
        console.error("Error creating checkout session:", err);
        return NextResponse.json(
            {error: err.message},
            {status: err.statusCode || 500}
        );
    }
}


