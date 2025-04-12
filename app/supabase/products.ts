import supabase from "@/app/supabase/supabase.configuration";
import {ProductsInterface} from "@/components/cards/ProductCard";
import {BusketInt} from "@/app/interfaces/busket";
import{ProductDetails} from "../interfaces/product_detail";
import { ProductPurshasedInt } from "../interfaces/product_purchased";

export async function GetProducts() {
    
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
        return products; 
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

export async function AddToCart(userId: string | undefined, productId: string | undefined) {
    const {error} = await supabase.from('busket').insert({
        userId: userId,
        productId: productId,
        status: 'pending',
        created_at: new Date().toISOString(),
    })
    return error;

}

export async function GetBusket(userId: string) {
    const {data} = await supabase.from('busket').select('*,products(title,image,description,slogan,M_price,Y_price)').eq('userId', userId).order("status", {ascending: false})

    return data?.map((product) => {
        return {
            userId: product.userId,
            product_id: product.productId,
            product_name: product.products.title,
            product_description: product.products.description,
            product_imageUrl: product.products.image,
            product_slogan: product.products.slogan,
            product_MonthlyPrice: product.products.M_price,
            product_YearlyPrice: product.products.Y_price,
            product_status: product.status,
            created_at: product.products.created_at,
            closed_at: product.products.closed_at,


        } as BusketInt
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

export async function DeleteProductFromBusket(userId: string | undefined, product_id: string | undefined) {
    let error = ''
    const b = await supabase.from('busket').select('*').eq('userId', userId).eq('productId', product_id).eq('status', 'pending');
    if (b.error) {
        error = 'product already exists in your busket , please continue your purchase';
    } else {
        const u = await supabase.from('busket').update({
            'status': 'closed',
            'closed_at': new Date().toISOString()
        }).eq('userId', userId).eq('productId', product_id);
        if (u.error) {
            error = u.error.message;
        }
    }

    return error;
}

export async function getBusketItem(userId: string | undefined) {
    const {data} = await supabase.from('busket').select('*').eq('userId', userId).eq('status', 'pending');
    return data?.length;
}

export async function getProductDetails(productId:string|undefined){
if(productId){
  const {data} = await supabase.from('product_detail').select('*,products(title,image,description,slogan,M_price,Y_price)').eq('product_id',productId);

  return data?.map((product) => {
    return {
        product_id: product.product_id,
        product_name: product.products.title,
        product_description: product.products.description,
        product_imageUrl: product.products.image,
        MonthPrice: product.products.M_price,
        YearPrice: product.products.Y_price,
        details: product.details,
    } as ProductDetails;
  });

        
    }

}

export async function getPurchasedProduct(userId:string|undefined){
    if(userId){
        const {data} = await supabase.from('subscriptions').select('*,products(title,image,description,slogan,M_price,Y_price)').eq('userId',userId);
        return data?.map((product) => {
            return {
                userId : product.userId,
                product_id: product.product_id,
                product_name: product.products.title,
                product_imageUrl: product.products.image,
                activation_key: product.activation_key,
                created_at: product.start,
                period: product.period,
                end: product.end,

            }as ProductPurshasedInt

        })

    }
}
