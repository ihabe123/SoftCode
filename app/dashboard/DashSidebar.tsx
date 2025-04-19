'use client'
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar
} from "@/components/ui/sidebar";
import {BrandFont} from "@/components/Brand";
import {ChartBarBig, ChevronLeft, ChevronRight, House, LogOut, ShoppingBasket, UserRound} from "lucide-react";

import {Avatar, AvatarImage} from "@/components/ui/avatar";
import {useContext} from "react";

import {Skeleton} from "@/components/ui/skeleton";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {useRouter} from "next/navigation";
import { SessionContext } from "@/app/GlobalContext/sessionContext";




export const DashSidebar = () => {
    const {session} = useContext(SessionContext)
    
    const router = useRouter()
    const userId = session?.user.id;
    const {state, toggleSidebar,isMobile} = useSidebar()
    if(!isMobile){
        return (
            <Sidebar collapsible='icon' variant='inset'
                     className={`overflow-hidden bg-background py-5 ${state === 'expanded' && 'border-r'} `}>
                <SidebarHeader>
                    <h1 className={`${BrandFont.className} text-4xl text-black mt-3 dark:text-white  mx-auto font-bold overflow-hidden`}>
                        {state === 'expanded' ? 'SoftCode' : 'SC'}
                    </h1>
    
                </SidebarHeader>
                <SidebarContent>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton onClick={toggleSidebar} tooltip='Toogle sidebar'>
                                {state === 'expanded' ? <ChevronLeft/> : <ChevronRight/>} <span>Toggle sidebar</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton tooltip='Home'>
                                <House/> Home
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                    <SidebarGroup>
                        <SidebarGroupLabel>Actions</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton>
                                        <ChartBarBig/> statics
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton onClick={() => {
                                        router.push(`/dashboard/${userId}/shop`)
                                    }}>
                                        <ShoppingBasket/> Shop
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton size='lg' className='gap-2' asChild>
                                <DropdownMenu>
                                    <DropdownMenuTrigger>
                                        <Avatar className=' w-8 h-8'>
                                            {session?.user.user_metadata.picture ?
                                                <AvatarImage src={session.user.user_metadata.picture}/>
                                                :
    
                                                <Skeleton className='w-full h-full'/>
    
                                            }
    
                                        </Avatar>
                                        <div className={state === 'expanded' ? 'block' : 'hidden'}>
                                            <span
                                                className='inline font-bold '>{session?.user?.user_metadata?.name.toLowerCase()}</span>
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
    
    
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarFooter>
            </Sidebar>
        );
    }

    return null ;
  
};