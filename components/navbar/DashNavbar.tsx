'use client'
import {Button} from "@/components/ui/button";
import {SessionContext} from "@/app/GlobalContext/sessionContext";
import {useContext, useEffect, useState} from "react";
import {Skeleton} from "@/components/ui/skeleton";

import Image from "next/image";
import {usePathname, useRouter} from "next/navigation";
import {SaveCompanyData} from "@/app/cookies/WriteData";
import { ChartBarBig, House, LogOut, Menu,ShoppingBasket,ShoppingCart, UserRound} from "lucide-react";
import {CompanyContext} from "@/app/GlobalContext/user.context";
import supabase from "@/app/supabase/supabase.configuration";
import {getBusketItem} from "@/app/supabase/products";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import { useSidebar } from "../ui/sidebar";
import { SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger,Sheet, SheetFooter } from "../ui/sheet";
import Link from "next/link";
import { DropdownMenu } from "../ui/dropdown-menu";
import { Avatar, AvatarImage } from "../ui/avatar";
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Separator } from "../ui/separator";
import { signOut } from "@/app/supabase/auth/auth";


export const DashNavbar = ({isFirstTime}: { isFirstTime: boolean | undefined }) => {
    const {session}= useContext(SessionContext)
    const companyData = useContext(CompanyContext)
    const [loading, setLoading] = useState(false)
    const {isMobile}= useSidebar()
    const router = useRouter()
    const [isOpen, setIsOpen] = useState(false)
    const [name, setName] = useState<string | undefined>(undefined)
    const [logo, setLogo] = useState<string | undefined>(undefined)
    const pathname = usePathname();
    const id = pathname.split("/")[2];
    const queryClient = useQueryClient()
    const busketItemsData = useQuery({
        queryKey: ['busketItems'],
        queryFn: () => getBusketItem(session?.user.id),
        enabled: !!session?.user.id,
        refetchInterval: false, refetchOnWindowFocus: false
    })
    useEffect(() => {

        if (!isFirstTime && session?.user) {


            setLogo(companyData?.publicUrl);
            setName(companyData?.title)


            supabase
                .channel("track_busket")
                .on(
                    "postgres_changes",
                    {schema: "public", table: "busket", event: "*"},
                    (payload) => {
                        queryClient.invalidateQueries({queryKey: ['busketItems']});
                    }
                )
                .subscribe()

        }
        if (name && logo) {
            SaveCompanyData(name, logo);
        }


    }, [session, isFirstTime, id, name, logo, companyData?.publicUrl, companyData?.title, queryClient]);

    const userId = session?.user.id;
    return (
        <header
            className={`md:w-full w-screen py-5  h-[70px]   items-center bg-sidebar   flex  px-5 md:px-16 ${!isFirstTime ? 'justify-between' : 'justify-end'}`}>
            {!isFirstTime && <h1 className='font-bold text-xl flex items-center gap-3'>
                {logo ? <Image src={logo} alt='lgogo' width={40} height={40} loading='lazy' className="max-md:w-[30px] max-md:h-[30px]"/> :
                    <Skeleton className='w-10 h-10'/>}
                {name ? name : <Skeleton className='w-28 h-7'/>}
            </h1>}
            <div className={`flex items-center justify-between gap-5 `}>


                {!isMobile && <Button onClick={() => {
                    setLoading(true);
                    signOut();
                    
                }} loading={loading} 
                
                >
                    SignOut
                </Button>}
                {busketItemsData.isPending ? <Skeleton/> :
                    <Button variant='ghost' size='icon' className='relative' onClick={() => {
                        router.push(`/dashboard/${session?.user.id}/cart`)
                    }}>
                        <ShoppingCart/>
                        <div
                            className='absolute -bottom-2 bg-black dark:bg-white text-white dark:text-black w-5 h-5 -right-2 rounded-full'>{busketItemsData.data}</div>
                    </Button>}

                   {isMobile && 
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
  <SheetTrigger asChild>
    <Button variant='ghost' size='icon'  >
        <Menu/>
    </Button>
  </SheetTrigger>
  <SheetContent className="w-full h-full p-5" side='left'>
    <SheetHeader>
    <SheetTitle className="text-center">Sheet menu</SheetTitle>
    </SheetHeader>

    <div className="grid grid-cols-1 w-full gap-4  py-6">
    <DropdownMenu>
                                    <DropdownMenuTrigger className="flex items-center gap-2">
                                        <Avatar className=' w-16 h-16'>
                                            {session?.user.user_metadata.picture ?
                                                <AvatarImage src={session.user.user_metadata.picture}/>
                                                :
    
                                                <Skeleton className='w-full h-full'/>
    
                                            }
    
                                        </Avatar>
                                        <div className='text-start space-y-0'>
                                            <span
                                                className='inline font-bold '>{session?.user?.user_metadata.name.toLowerCase()}</span>
                                            <h1 className='text-sm text-slate-500'>{session?.user?.email}</h1>
                                        </div>
    
    
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent side='top' className='DropDownMenuContent'>
                                        <DropdownMenuLabel className='text-lg text-center mb-2'>My
                                            account</DropdownMenuLabel>
                                        <DropdownMenuItem className='DropDownMenuItem' onClick={() => {
                                            router.push(`${userId}/profile`)
                                        }}>
                                            <UserRound
                                                size={32}/>
                                            Profile</DropdownMenuItem>
    
                                        <DropdownMenuItem className='DropDownMenuItem'><LogOut/>Logout</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <Separator/>

    
    </div>
    <div className="grid grid-cols-1 w-full gap-4 my-5 ">
   <Link href={`dashboard/${userId}/`} className="flex gap-4 items-center" onClick={()=>setIsOpen(false)}><House size={30} /> Home</Link>
      <Link href='/' className="flex gap-4 items-center"   onClick={()=>setIsOpen(false)}><ChartBarBig size={30} /> statics</Link>
      <Link href={`/dashboard/${userId}/shop`} className="flex gap-4 items-center"  onClick={()=>setIsOpen(false)}><ShoppingBasket size={30} /> Shop</Link>
    </div>
    <SheetFooter className="absolute bottom-0 w-full p-5">
   
   <div className="flex items-center gap-2 justify-between">
   
                                <Button onClick={() => {
        setLoading(true);
        signOut()
        setLoading(false)
        
        
    }} loading={loading}  size='icon' variant='ghost'
    
    >
        <LogOut/> Logout
    </Button>
   </div>
  
                                        

    
  </SheetFooter>
  </SheetContent>
 
</Sheet>
}


            </div>


        </header>
    );
};