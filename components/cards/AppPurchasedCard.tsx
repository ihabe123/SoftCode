import Image from "next/image"
import { Card, CardContent, CardHeader } from "../ui/card"
import { ProductPurshasedInt } from "@/app/interfaces/product_purchased"
import { Skeleton } from "../ui/skeleton"
import dayjs from 'dayjs';
import { Calendar, CalendarDays, Timer } from "lucide-react"
import { Badge } from "../ui/badge"
import HideKey from "../HideKey";

type CardProps = {
    data: ProductPurshasedInt|undefined
}
const AppPurchasedCard = ({data}:CardProps) => {
    const today = dayjs().startOf('day');
  return (
    <Card className="p-3 md:w-[400px] w-full max-md:mx-auto">
        <CardHeader className="relative p-4">
            <Badge className="absolute top-0 right-0">{!data ? <Skeleton/> : today.isSame(data.end)|| today.isAfter(data.end) ? 'terminated' : 'activated'}</Badge>
            <div className="flex items-center gap-5">
                {!data ? (
                    <>
                    <Skeleton className="h-20 w-20" />
                    <Skeleton className="w-1/2 h-8" />
                    </>
                ) : (
                    <>
                    <Image src={data.product_imageUrl.toString()} alt={data.product_name} width={100} height={100} className="h-20 w-20 rounded-xl" />
                    <h1 className="text-2xl font-bold">{data.product_name}</h1>
                    
                    </>
                )}

            </div>
            
        </CardHeader>
        <CardContent className="gap-2 grid">
            <p className="flex items-center gap-2"><CalendarDays/> start : {dayjs(data?.created_at).format("MMMM D, YYYY h:mm A")}</p>
            <p className="flex items-center gap-2"><Timer/> period : {data?.period}</p>
            <p className="flex items-center gap-2"><Calendar/> end : {dayjs(data?.end).format("MMMM D, YYYY h:mm A")}</p>
            <div className="flex gap-2">secret key : <HideKey secretKey={data?.activation_key as string}/></div>
        </CardContent>
    </Card>
  )
}

export default AppPurchasedCard