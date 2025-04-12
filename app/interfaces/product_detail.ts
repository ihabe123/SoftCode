import { ProductsInterface } from "@/components/cards/ProductCard"
export default interface Product {
    product_id:string,
    product_name:string,
    product_imageUrl:string[],
    product_description:string,
    MonthPrice:number | null,
    YearPrice:number | null
}
export  interface ProductDetails extends Product {
    details:{features:string[],
        customers_rating:[{
           avatar_img:string,
           name:string,
           job:string,
           rating:string,
           description:string
   }]}
}


