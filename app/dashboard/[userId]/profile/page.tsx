'use client'
import {Avatar, AvatarImage} from "@/components/ui/avatar";
import {useContext} from "react";
import {SessionContext} from "next-auth/react";
import {Skeleton} from "@/components/ui/skeleton";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {CompanyContext} from "@/app/GlobalContext/user.context";


const page = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const userData = useContext(SessionContext);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const comapnyData = useContext(CompanyContext)

    const data = userData?.data;


    return (
        <section className='bg-sidebar w-full h-screen  py-10 px-5  '>

            <div className='w-full border gap-4 grid text-center'>

                <Avatar className='w-40 h-40 mx-auto'>
                    {data?.user.image ? <AvatarImage src={data.user.image}/> : <Skeleton/>}
                </Avatar>
                <Tabs defaultValue="account" className="w-[400px] mx-auto">
                    <TabsList>
                        <TabsTrigger value="account">My account</TabsTrigger>
                        <TabsTrigger value="company">My company</TabsTrigger>
                    </TabsList>
                    <TabsContent value="account">Make changes to your account here.</TabsContent>
                    <TabsContent value="comapny">{comapnyData.publicUrl}</TabsContent>
                </Tabs>

            </div>

        </section>
    )
}
export default page;