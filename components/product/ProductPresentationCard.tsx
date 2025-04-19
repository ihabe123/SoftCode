'use client'
import { ProductDetails } from "@/app/interfaces/product_detail";
import { Card, CardContent } from "../ui/card";
import { Skeleton } from "../ui/skeleton";
import Image from "next/image";
import { Button } from "../ui/button";
import { useContext } from "react";

import { AddToCart } from "@/app/supabase/products";
import { toast } from "sonner";
import { SessionContext } from "@/app/GlobalContext/sessionContext";
type ProductPresentationCardProps = {
    data: ProductDetails[]|undefined;
   
  };
  
const ProductPresentationCard = ({data}:ProductPresentationCardProps) => {
  const userData = useContext(SessionContext);
  async function PutCart() {
    if (!data) return;
    await Promise.all(data.map(async (product) => {
        const error = await AddToCart(userData?.session?.user.id, product.product_id)
        if (error) {
            toast.error(error.message)
        } else {
            toast.success(`Success: product ${product.product_name} has been insered successfully`)
        }
    }))}
return(
    <Card className="border-0 ">
       
            
                <CardContent className="flex gap-10 w-full h-full   items-center">
                 {!data ? (
                     <>
                     <Skeleton className="w-52 h-52"/>
                       <div className="w-full py-4 h-full space-y-5">
                           <Skeleton className="w-1/2 h-8"/>
                           <Skeleton className="w-full h-16"/>
                           <Skeleton className="w-16 h-8"/>
                           <Skeleton className="w-full h-10"/>
                           <Skeleton className="w-full h-10"/>
                           
                       </div>
                     </>
                 ):data.map((product) => (
                    <div key={product.product_id} className="flex gap-10 w-full h-full   items-center">
                    <Image src={product.product_imageUrl.toString()}  alt="product" width={208} height={208} className="rounded-lg" />
                      <div className="w-1/2 py-7 h-full space-y-3 " >
                          <h2 className="text-4xl font-bold">{product.product_name}</h2>
                        
                          <p>{'⭐'.repeat(5)} (234)</p>
                            <h2 className="text-3xl font-extrabold flex gap-3 items-end">
                                <div>${product.MonthPrice}/<span className="text-base">month</span></div>
                                <span className="text-xl">or</span>
                                <div>${product.YearPrice}/<span className="text-base">year</span></div>
                                </h2>
                          
                          
                          <Button className="w-full" size='lg' onClick={PutCart} >Add to cart</Button>
                          <Button variant='outline' size='default' className="w-full" >Buy Now</Button>
                          
                      </div>
                    </div>
                 ))
                 }


                </CardContent>

           
            
      
    </Card>
)

  

}
export default ProductPresentationCard;