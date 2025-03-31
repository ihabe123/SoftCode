import {ratingInt} from "@/app/interfaces/rating";
import {RatingCard} from "@/components/cards/RatingCard";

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
    },
    {
        person: 'Adrian J.',
        rating: 5,
        description: 'L realy like this app',
        role: 'Senior Developer',
    },
    {
        person: 'Adrian J.',
        rating: 5,
        description: 'L realy like this app',
        role: 'Senior Developer',
    }
]

export const RatingSec = () => {
    return (
        <section className=' w-full space-y-10'>
            <h2 className='text-5xl font-bold text-white text-center'>View Our Customers rate our services</h2>
            <div className='grid grid-cols-3 gap-2 p-3  '>

                {people.map((rate, index) => <RatingCard {...rate} key={index}/>)}
            </div>

        </section>
    );
};