'use client';
import {useQuery} from '@tanstack/react-query';
import {getProducts} from '@/app/stripe/stripe';
import React from 'react';
import {useParams} from 'next/navigation';

import { getProductDetails } from '@/app/supabase/products';

import ProductPresentationCard from '@/components/product/ProductPresentationCard';
import Paragraph from '@/components/product/Paragraph';

const ProductPage = () => {
    const params = useParams();
const productId = params?.productId?.toString();


    
    const data = useQuery({
        queryKey: ['product', productId],
        queryFn: () => getProducts(),
    });
    const {data:product_details} = useQuery({
        queryKey:['product_details',productId],
        queryFn: ()=>getProductDetails(productId?.toString())
    })

    
   




    return (
<section className='w-full  p-5'>
    
    <ProductPresentationCard data={product_details}/>
  
         <Paragraph data={product_details} type='description'/>
         <Paragraph data={product_details} type='features'/>
          <Paragraph data={product_details} type='customers_rating'/>

        </section>
    );

   
};

export default ProductPage;

