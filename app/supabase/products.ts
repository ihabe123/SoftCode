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

export async function AddToCart(userId: string, productId: string) {
    const {error} = await supabase.from('busket').insert({
        userId: userId,
        productId: productId,
    })
    return error;
}

export async function GetBusket(userId: string) {
    const {data} = await supabase.from('busket').select('productId').eq('userId', userId);
    return data;
}