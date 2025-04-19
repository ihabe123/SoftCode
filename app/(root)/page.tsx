'use client'
import {HeroSec} from "@/components/sections/HeroSec";
import {HomeNavbar} from "@/components/navbar/HomeNavbar";
import {HighlightSec} from "@/components/sections/HighlightSec";
import {RatingSec} from "@/components/sections/RatingSec";
import {ratingInt} from "@/app/interfaces/rating";
import Image from "next/image";

const people: ratingInt[] = [
    {
        person: 'Sarah J.',
        rating: 5,

        description: 'This store made it so easy to find exactly what I was looking for! The apps are top-quality and the customer support is amazing!',
        role: 'Customer',
    },
    {
        person: 'James T.',
        rating: 4,

        description: 'The website is so user-friendly! I had a small issue with my order, but the support team solved it quickly. Definitely coming back!',
        role: 'Customer',
    },
    {
        person: 'Anna K.',
        rating: 5,

        description: 'Partnering with this platform has been fantastic! The integration process was smooth, and the feedback from users is overwhelmingly positive.',
        role: 'Senior Developer',
    },
    {
        person: 'John M.',
        rating: 4,

        description: 'The platform is incredibly well-designed for app deployment. As a data developer, I found it easy to integrate analytics into my app and get real-time feedback.',
        role: 'Data Developer',
    }
]

export default function Home() {


    return (
        <section className=' w-screen relative h-full overflow-hidden bg-transparent '>
            <div className=' w-screen h-screen   relative heroSection '>
            {/* <Image
                           src='/background.jpg'
                           alt='hero'
                           fill
                           className='z-0 left-0 top-0 w-screen h-screen object-cover absolute '
                           aria-hidden="true"
                       /> */}
                       <HomeNavbar/>
                       <HeroSec/>
            </div>

            
            
            <div className='backdrop-blur-2xl'>
                <HighlightSec/>
                <RatingSec/>
            </div>


        </section>
    );
}
