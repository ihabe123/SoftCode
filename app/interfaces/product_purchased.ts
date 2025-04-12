import Product from "./product_detail";

export interface ProductPurshasedInt extends Product {
    userId: string,
    activation_key: string,
    period: string,
    end: Date,
    created_at: Date,

}