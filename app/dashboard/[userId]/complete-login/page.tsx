'use client'


import {redirect, useRouter} from "next/navigation";
import {useContext, useState} from "react";
import {Input} from "@/components/ui/input";
import {LoadImage} from "@/components/LoadImage";
import {LoadCompanyData} from "@/app/supabase/companies";

import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {companySchema} from "@/app/schemas/zod.schema";
import {zodResolver} from "@hookform/resolvers/zod";
import {Button} from "@/components/ui/button";
import Image from "next/image";
import {toast} from "sonner";

import {Textarea} from "@/components/ui/textarea";
import {useQueryClient} from "@tanstack/react-query";
import { SessionContext } from "@/app/GlobalContext/sessionContext";
import { LoadCompanyLogo } from "@/app/supabase/storage";



const page = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [loading, setLoading] = useState<boolean>(false)
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const queryClient = useQueryClient()
    // const data: boolean | undefined = queryClient.getQueryData(['isFirstTime'])

// eslint-disable-next-line react-hooks/rules-of-hooks
    const {session} = useContext(SessionContext)
    
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const router = useRouter()
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const companyForm = useForm<z.infer<typeof companySchema>>({
        resolver: zodResolver(companySchema),
        defaultValues: {
            name: '',
            logo: undefined,
            info: ''
        }
    })


    const handleSubmit = async (values: z.infer<typeof companySchema>) => {
        console.log('values', values+' session', session?.user.id)
        setLoading(true);
        const error = await LoadCompanyData(session?.user.id, values.name,values.info);
        const error1 = await LoadCompanyLogo(session?.user.id, values.logo);
        if (error?.error || error1?.error) {
            toast.error(error?.error?.message || error1?.error?.message);
            
        } else {
            router.push('/dashboard')
            return;
        }
        setLoading(false);


    }
    return (
        <section className='px-20 py-10 space-y-7 bg-sidebar h-screen w-full'>
        
            <h1 className='text-4xl font-bold'>{session?.user?.user_metadata.name}, {session?.user.id}</h1>
            <p className='text-gray-500 dark:text-gray-400'>You&#39;re almost there! Please follow the instructions
                below to complete your login process.</p>
            <div className='flex'>

                <Form {...companyForm}>
                    <form onSubmit={companyForm.handleSubmit(handleSubmit)} className='grid gap-6 w-1/2'>
                        <FormField
                            control={companyForm.control}
                            name="name"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Acme" {...field} />
                                    </FormControl>

                                    <FormMessage/>
                                </FormItem>
                            )}
                        />


                        <FormField
                            control={companyForm.control}
                            name="logo"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>logo</FormLabel>
                                    <FormControl>
                                        <LoadImage onLogoChange={(file) => {
                                            field.onChange(file)
                                            companyForm.setValue('logo', file)
                                        }}/>
                                    </FormControl>

                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={companyForm.control}
                            name="info"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>About your company</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Acme is founded on ..." {...field} />
                                    </FormControl>

                                    <FormMessage/>
                                </FormItem>
                            )}
                        />


                        <Button type='submit' loading={loading}>Submit</Button>


                    </form>

                </Form>
                <div className='w-1/2 px-5 py-1 '>
                    <h1 className='font-bold my-auto text-2xl text-center
                     bg-gradient-to-r from-gray-600 via-gray-400 to-gray-800
                      bg-clip-text text-transparent'>help us to customise our apps with your company metadata</h1>
                    <Image src='/customise.jpg' alt='customise' className='mx-auto' width={400} height={500}/>
                </div>
            </div>
        </section>
    );
};
export default page;