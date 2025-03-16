
import {ReactNode} from "react";
import Image from "next/image";
import {Brand} from "@/components/Brand";



export default function AuthLayout({children} : {children: ReactNode})  {

  return (
      <section className='w-screen h-screen flex overflow-hidden px-20 py-5 '>
          <Brand className='absolute top-10 left-10'/>
           <div className='w-1/2 h-screen xl:flex justify-center items-center hidden '>
               <Image
                   src='/login.png'
                   alt="hero"
                   width={400}
                   height={400}
                   className="  max-md:hidden dark:bg-white rounded-2xl"
                   priority
                   placeholder="empty"
               />

           </div>



        <main className='xl:w-1/2 h-full   w-full'>
              {children}
        </main>
      </section>
  )
 }
