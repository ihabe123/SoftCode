'use client'
import {Avatar, AvatarImage} from "@/components/ui/avatar";
import {useContext, useState} from "react";

import {Skeleton} from "@/components/ui/skeleton";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {CompanyContext} from "@/app/GlobalContext/user.context";
import { SessionContext } from "@/app/GlobalContext/sessionContext";


const page = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const userData = useContext(SessionContext);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const comapnyData = useContext(CompanyContext)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [activeTab, setActiveTab] = useState("account");

    const data = userData?.session;


    return (
        <section className='bg-sidebar w-full h-screen  py-10 px-5  '>

            <div className='w-full  grid text-center'>

                <Avatar className='w-40 h-40 mx-auto '>
                    {
                        activeTab === 'account' ? data?.user.user_metadata.picture ? <AvatarImage src={data.user.user_metadata.picture}/> :
                            <Skeleton/> : <AvatarImage src={comapnyData.publicUrl}/>
                    }

                </Avatar>
                <Tabs defaultValue="account" className="w-[400px] mx-auto" value={activeTab}
                      onValueChange={setActiveTab}>

                    <TabsContent value="account">
                        <h1 className='font-bold'>{data?.user.user_metadata.name}</h1>
                        <p className='text-sm text-slate-500 dark:text-slate-400'>{data?.user.email}</p>
                    </TabsContent>
                    <TabsContent value="company" className=''>
                        <h1 className='text-2xl font-bold'>{comapnyData.title}</h1>
                    </TabsContent>

                    <TabsList className='mt-4'>
                        <TabsTrigger value="account">My account</TabsTrigger>
                        <TabsTrigger value="company">My company</TabsTrigger>
                    </TabsList>
                </Tabs>

            </div>


        </section>
    )
}
export default page;