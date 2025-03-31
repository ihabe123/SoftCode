import {HighlightCard} from "@/components/cards/HighlightCard";


export const HighlightSec = () => {
    return (
        <section className='   flex flex-col items-center justify-center h-screen space-y-24'>
            <h2 className='text-center font-bold text-white text-5xl '>Why choose us ?</h2>

            <div className='grid xl:grid-cols-3 gap-5 md:grid-cols-2 sm:grid-cols-1'>

                <HighlightCard type='place'/>
                <HighlightCard type='app'/>
                <HighlightCard type='docs'/>


            </div>
        </section>
    );
};