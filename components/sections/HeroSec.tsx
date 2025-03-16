'use client'
import Image from "next/image";

import {Button} from "@/components/ui/button";



export const  HeroSec = () => {


    return (
        <section className='w-screen h-[calc(100vh-75px)]  md:p-10 p-5  md:flex   bg-background relative items-center'>
            <main className='lg:w-1/2 h-full  z-10 w-full max-lg:text-center  flex items-center'>

                <div>
                    <h1 className='text-[min(7vh,70px)] font-bold   '>Empowering Your Business with
                        Custom Software
                        Solutions</h1>
                    <p className='text-xl'>
                        Our team specializes in creating high-quality,
                        tailored applications designed to accelerate your business growth and innovation.
                    </p>
                    <div className='mt-5 flex lg:w-1/2 md:justify-between justify-evenly max-lg:mx-auto w-full  '>
                        <Button size='lg' className='HeroButton' >
                            Get started
                        </Button>
                        <Button size='lg' className='HeroButton md:ml-10 ' variant='secondary'>
                            See our apps
                        </Button>
                    </div>
                </div>

            </main>



                <Image src="/hero.png" alt="Background" width={700} height={800} objectFit="cover" quality={100}
                       className='max-lg:hidden  '/>



        </section>
    );
};