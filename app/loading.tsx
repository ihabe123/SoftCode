
export default function Loading() {

    return <section
        className='absolute top-0 left-0 w-full h-full flex items-center justify-center z-50 backdrop-blur-2xl'>
        <div className="w-10 h-10 border-4 border-gray-400 border-t-black rounded-full animate-spin"></div>
    </section>
}