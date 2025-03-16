'use client'
import {HomeNavbar} from "@/components/navbar/HomeNavbar";

import {HeroSec} from "@/components/sections/HeroSec";


export default  function Home() {



  return (
   <section className='w-screen h-screen dark:bg-gray-900'>
       <HomeNavbar/>
       <HeroSec/>


   </section>
  );
}
