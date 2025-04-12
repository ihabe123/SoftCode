import { ProductDetails } from '@/app/interfaces/product_detail';
import React from 'react'
import { Skeleton } from '../ui/skeleton';
import RatingCard from './RatingCard';
interface Paragraphrops  {
    data: ProductDetails[]|undefined;
     type : 'features' | 'customers_rating'|'description';
  };
const Paragraph = ({data,type}:Paragraphrops) => {
    
  return (
    <main className='w-full h-full my-5 '>
      {!data
      ? (
        <>
        <Skeleton className="w-1/2 h-10"/>
        <Skeleton className="w-full h-36"/>
        </>

      ):type === 'description' ? (
        <div className='space-y-4'>
        <h1 className='text-4xl font-bold'>{`What is ${data[0].product_name} ?`}</h1>
        <p className='text-xl'>{data[0].product_description}</p>
        </div>
      ):type === 'features' ? (
        <div className='space-y-4'>
        <h1 className='text-4xl font-bold'>Key Features :</h1>
        <ul>
            {data[0].details.features.map((feature,index) => (<li key={index} className='text-xl'><span>✔️</span>{feature}</li>))}
          
        </ul>
        </div>
      ):(
        <div className='space-y-4'>
        <h1 className='text-4xl font-bold'>Customers review :</h1>
       <main className='grid lg:grid-cols-2 max-md:grid-cols-1 gap-6 w-full h-full '>
       {data[0].details.customers_rating.map((rating,index) => (
        <RatingCard {...rating} key={index}/>
       ))}
       </main>
        </div>
      )

      } 
        
    </main>
  )
}

export default Paragraph