import {Card, CardContent, CardHeader} from "@/components/ui/card";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";

interface props {
    avatarUrl?: string;
    person: string;
    role: string;
    rating: number;
    description: string;


}

export const RatingCard = ({avatarUrl, person, rating, role, description}: props) => {
    return (
        <Card className='bg-dark w-[450px]'>
            <CardHeader>
                <div className='flex items-center gap-5 '>
                    <Avatar>
                        {avatarUrl ? <AvatarImage src={avatarUrl}/> :
                            <AvatarFallback>{person.slice(0, 2).toUpperCase()}</AvatarFallback>}
                    </Avatar>
                    <div>
                        <h2 className='text-white font-bold'>{person}</h2>
                        <p className='text-sm text-white'>{role}</p>
                    </div>
                </div>

            </CardHeader>
            <CardContent>
                {'⭐'.repeat(rating)}
                <p className='text-white'>{description}</p>
            </CardContent>
        </Card>
    );
};