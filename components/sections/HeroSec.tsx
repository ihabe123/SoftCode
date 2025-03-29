'use client'


import {Button} from "@/components/ui/button";

export const HeroSec = () => {


    return (
        <section
            className='  w-screen h-[calc(100vh-75px)]  md:p-10 p-5  md:flex   relative  items-center'>
            <main className='mx-auto   grid gap-10'>
                < h1 className='text-6xl font-extrabold text-white text-center'> Discover Apps for Every Need</h1>
                <p className='text-2xl text-white text-center px-5 leading-10'>Find apps to boost productivity, enhance
                    learning,
                    and
                    enjoy your
                    free time, all in one place,all the tools
                    you need are in one place—trusted by developers and relied upon by customers.</p>
                <div className='mx-auto gap-8 grid-cols-2 grid'>
                    <Button variant='outline' size='lg'>Learn more</Button>
                    <Button size='lg'>Get started</Button>
                </div>
            </main>

        </section>
    );
};