import supabase from "@/app/supabase/supabase.configuration";
import {ProductsInterface} from "@/components/cards/ProductCard";

export async function GetProducts() {
    // Fetch products from Supabase
    const {data: products, error: productsError} = await supabase
        .from('products')
        .select('*');
    if (productsError) {
        console.error('Error fetching products:', productsError.message);
        return [];
    }

    const {data: images, error: imagesError} = await supabase.storage
        .from('products')
        .list();
    if (imagesError) {
        console.error('Error fetching images:', imagesError.message);
        return products; // Return products without images if there's an error
    }
    return products.map(product => {
        const productImage = images.find(img => img.name.startsWith(product.id));
        return {
            ...product,
            imageUrl: productImage
                ? supabase.storage.from('products').getPublicUrl(productImage.name).data.publicUrl
                : null,
        } as ProductsInterface;
    });
}

export async function AddToCart(userId: string | undefined, productId: string, product_image: string, product_name: string, product_description: string | null) {
    const {error} = await supabase.from('busket').insert({
        userId: userId,
        productId: productId,
        product_name: product_name,
        product_image: product_image,
        product_description: product_description,
        status: 'pending'
    })
    return error;

}

export async function GetBusket(userId: string) {
    const {data} = await supabase.from('busket').select('*').eq('userId', userId);
    return data?.map((product) => {
        return {
            product_id: product.productId,
            product_name: product.product_name,
            product_description: product.product_description,
            product_imageUrl: product.product_image,
            product_status: product.status


        }
    })
}

export async function getActivationKeyDetails(userId: string, productId: string) {
    const {data} = await supabase.from('subscriptions').select('*').eq('userId', userId).eq('product_id', productId);
    return data?.map((product) => {
        return {
            userId: product.userId,
            name: product.name,
            email: product.email,
            start: product.start,
            period: product.period,
            end: product.end,
            product_id: product.product_id,
            activation_key: product.activation_key
        } as ActivationKeyInt
    })
}

export interface ActivationKeyInt {
    userId: string,
    name: string,
    email: string,
    start: string,
    period: string,
    end: string,
    product_id: string,
    activation_key: string
}

