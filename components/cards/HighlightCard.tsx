import {Card, CardContent, CardHeader} from "@/components/ui/card";
import {useState} from "react";
import {Blocks, LibraryBig, Notebook} from "lucide-react";

type props = {
    type: 'place' | 'app' | 'docs'
}
export const HighlightCard = ({type}: props) => {
    const [isHovered, setIsHovered] = useState<boolean>(false)
    return (
        <Card className='w-[400px] bg-min hover:cursor-pointer hover:scale-95 transform transition duration-200'
              onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <CardHeader>
                <div className='flex items-center gap-5 '>
                    {type === 'place' && <Blocks color='#ffffff' size={50}/>}
                    {type === 'app' && <LibraryBig color='#ffffff' size={50}/>}
                    {type === 'docs' && <Notebook color='#ffffff' size={50}/>}
                    <h3 className='text-white text-2xl font-bold'>
                        {type === 'place' && 'All in one place'}
                        {type === 'app' && 'Explore various  apps'}
                        {type === 'docs' && 'Docs for all apps'}
                    </h3>
                </div>
            </CardHeader>
            <CardContent>
                <p className='text-white'>
                    {type === 'place' && 'Discover a marketplace where all your app needs come together!\n' +
                        '                    From productivity tools to business solutions, entertainment, and security,\n' +
                        '                    find everything in one seamless platform.'}

                    {type === 'app' && 'Browse our collection of apps to find the perfect solution' +
                        ' for your problem. With a variety of tools to choose from,' +
                        ' you\'ll easily find one that fits your needs and makes your tasks easier.'}
                    {type === 'docs' && 'We offer clear documentation for every app. Whether you\'re just starting' +
                        ' or already experienced, our guides help you get the most out of each app.' +
                        ' From setup to advanced features, everything you need is available to make your experience easier.'}

                </p>
            </CardContent>

        </Card>
    );
};