import {HighlightCard} from "@/components/cards/HighlightCard";
import {RatingCard} from "@/components/cards/RatingCard";

export const HighlightSec = () => {
    return (
        <section className=' bg-transparent  flex flex-col items-center justify-center h-screen space-y-24'>
            <h2 className='text-center font-bold text-white text-5xl '>Why choose us ?</h2>

            <div className='grid grid-cols-3 gap-5'>

                <HighlightCard type='place'/>
                <HighlightCard type='app'/>
                <HighlightCard type='docs'/>
                <RatingCard person='ihabe' role='Senior dev' rating={4} description='this is a test'/>

            </div>
        </section>
    );
};