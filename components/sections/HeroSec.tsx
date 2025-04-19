'use client'



import { Badge } from "../ui/badge";
export const HeroSec = () => {


    return (
        <section
            className='  w-screen h-[calc(100vh-75px)]  md:p-10 py-20  p-5  md:flex flex-col   relative   z-20 '>
                
          <main className="text-center mx-auto mt-10  h-fit">
          <Badge className=" h-7 rounded-full bg-red-500  text-white text-center mb-3 hover:cursor-pointer" color="black">AI powered features</Badge>
          <h1 className="text-5xl font-bold mb-4">Powerful</h1>
          <h1 className="text-5xl font-bold mb-4">Scalable</h1>
          <h1 className="text-5xl font-bold">Buissness-Ready</h1>
          </main>
          <p className="w-1/2 text-center mx-auto mt-6">learning,and enjoy your free time, all in one place,all the tools you need are in one place—trusted by developers and relied upon by customers.</p>

        </section>
    );
};