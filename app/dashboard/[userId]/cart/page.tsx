'use client'
import {useContext, useEffect, useMemo, useState} from "react";
import {SessionContext} from "next-auth/react";
import {GetBusket} from "@/app/supabase/products";
import {ProductCart} from "@/components/cards/ProductCart";
import supabase from "@/app/supabase/supabase.configuration";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {ProductCardSkel} from "@/components/skeleton/ProductCardSkel";
import {Input} from "@/components/ui/input";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {useRouter} from "next/navigation";
import {BusketInt} from "@/app/interfaces/busket";


const page = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const router = useRouter()
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const userData = useContext(SessionContext)
    const [status, setStatus] = useState<'pending' | 'submitted' | 'closed' | 'none'>('none')
    const [search, setSearch] = useState<string>('')
    const [modifiedData, setModifiedData] = useState<BusketInt[] | undefined>([])
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const queryClient = useQueryClient()

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const {data, isPending} = useQuery({
        queryKey: ['busket'],
        queryFn: () => GetBusket(userData?.data?.user.id as string),

    })
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {

        supabase.channel('track_busket').on('postgres_changes', {
            event: '*',
            table: 'busket',
            schema: 'public'

        }, (payload) => {
            queryClient.invalidateQueries({queryKey: ['busket']});
            queryClient.invalidateQueries({queryKey: ['busketItems']});

        }).subscribe()


    }, [queryClient, userData?.data?.user.id]);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const searchProducts = useMemo(() => {
        return data?.filter((p) => {
            const matchesSearch = p.product_name.toLowerCase().includes(search.toLowerCase())
            const matchesStatus = status === 'none' || p.product_status === status
            return matchesSearch && matchesStatus
        })
    }, [data, search, status])


    return (
        <section className='w-full min-h-screen bg-sidebar p-3'>
            <div className='space-y-4 my-4'>

                <h1 className='text-3xl font-bold'>Hi {userData?.data?.user.name} !</h1>
                <p>You have {data?.length} items in your cart. Ready to check out?</p>
            </div>
            <main className='w-full h-full '>
                <div className='flex m-4 justify-between'>
                    <Input placeholder='search by name' className='w-1/4' onChange={(e) => setSearch(e.target.value)}/>
                    <Select onValueChange={(e: typeof status) => setStatus(e)} defaultValue='none'>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="status"/>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value='none'>none</SelectItem>
                            <SelectItem value="pending">pending</SelectItem>
                            <SelectItem value="closed">closed</SelectItem>
                            <SelectItem value="submitted">submitted</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <section className='bg-sidebar/50 w-full h-full p-3 space-y-3'>
                    {!modifiedData ? isPending ? <ProductCardSkel/> : data?.map((p, index) => (

                            <ProductCart key={index} {...p} product_imageUrl={p.product_imageUrl}
                                         userId={userData?.data?.user.id}/>))
                        :
                        modifiedData.map((p, index) => (
                            <ProductCart key={index} {...p} product_imageUrl={p.product_imageUrl}
                                         userId={userData?.data?.user.id}/>
                        ))

                    }
                    {searchProducts?.map((p, index) => (
                        <ProductCart key={index} {...p} product_imageUrl={p.product_imageUrl}
                                     userId={userData?.data?.user.id}/>
                    ))}


                </section>


            </main>


        </section>
    )
}
export default page;