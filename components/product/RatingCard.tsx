import { AvatarImage } from "@radix-ui/react-avatar"
import { Avatar } from "../ui/avatar"
import { Card, CardContent, CardHeader } from "../ui/card"

interface CardProps {
    avatar_img: string; name: string; job: string; rating: string; description:string;
}
const RatingCard = ({avatar_img,name,job,rating,description}:CardProps) => {
  return (
    <Card className="max-w-xl mx-auto">
        <CardHeader >
            <div className="flex items-center gap-4">
            <Avatar>
                <AvatarImage src={avatar_img} />
                
            </Avatar>
            <div className="">
                <h3 className="text-lg font-extrabold">{name}</h3>
                <p className="text-sm">{job}</p>
                <p>{rating}</p>
            </div>
            </div>
           
        </CardHeader>
        <CardContent>
            <p>{description}</p>
        </CardContent>
        
    </Card>
  )
}

export default RatingCard