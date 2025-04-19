'use server'

import Stripe from "stripe";
import {ProductsInterface} from "@/components/cards/ProductCard";
import exp from "constants";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export interface CustomProductsInterface {
    userId: string | undefined,
    product_id: string,
    product_name: string,
    product_description: string | null,
    product_imageUrl: string[],
    MonthPrice: number | null,
    YearPrice: number | null

}


export async function getProducts() {
    const products = await stripe.products.list()

    return await Promise.all(
        products.data.map(async (product) => {
            const prices = await stripe.prices.list({product: product.id});
            if (product.active) {
                const monthlyPrice = prices.data.find(price => price.recurring?.interval === 'month');
                const yearlyPrice = prices.data.find(price => price.recurring?.interval === 'year');
                return {
                    product_description: product.description,
                    product_id: product.id,
                    product_imageUrl: product.images,
                    product_name: product.name,
                    MonthPrice: monthlyPrice?.unit_amount,
                    YearPrice: yearlyPrice?.unit_amount


                } as ProductsInterface;
            }

        })
    );
}

export async function getPrice(product_id: string, period: 'month' | 'year' | undefined) {
    const prices = await stripe.prices.list({product: product_id});
    const price = prices.data.find(price => price.recurring?.interval === period);

    return {
        Price: price?.unit_amount
    }

}

export async function getPriceId(product_id: string, period: 'month' | 'year' | undefined) {
    const prices = await stripe.prices.list({product: product_id});
    const price = prices.data.find(price => price.recurring?.interval === period);
    return price?.id;

}

export async function getProductIdWithSession(sessionId: string) {
    try {
        const session = await stripe.checkout.sessions.retrieve(sessionId);

        const lineItems = await stripe.checkout.sessions.listLineItems(sessionId);

        if (!session) {
            return {error: 'Session not found'};
        }
        const productIds = lineItems.data.map((item) => item.price?.product);
        if (productIds.length === 0) {
            return {error: 'No products found in this session'};
        }

        return {productIds};

    } catch (error) {
        const e = error as Error;
        console.error('Error retrieving product IDs:', e);
        return {error: e.message || 'An error occurred'};
    }
}
export async function getCheckoutDetails(sessionId:string) {
    try {
        const session = await stripe.checkout.sessions.retrieve(sessionId);
        
        return {
            amountTotal: session.amount_total,
            currency: session.currency,
            paymentStatus: session.payment_status,
            customer: session.customer_details,
            metadata: session.metadata,
            subscription: session.subscription,
            status: session.status,
            created: session.created,
            lineItems: session.line_items,
            expiration: session.expires_at,
            creation: session.created,
            
          };
    } catch (error) {
        console.error('Error retrieving checkout session:', error);
        throw error;
    }
}



