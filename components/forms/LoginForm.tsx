'use client'
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {useForm} from "react-hook-form";

import {z} from "zod";
import {emailLoginschema} from "@/app/schemas/zod.schema";
import {zodResolver} from "@hookform/resolvers/zod";
import {EmailAuthInterface} from "@/app/supabaseTypes/interfaces";
import * as React from "react";
import {PuffLoader} from "react-spinners";


interface LoginFormProps {
    loading: boolean;
    action: (data: EmailAuthInterface) => void;
}

export const LoginForm = (props: LoginFormProps) => {


    const formHook = useForm<z.infer<typeof emailLoginschema>>({
        resolver: zodResolver(emailLoginschema),
        defaultValues: {
            email: '',
            password: ''
        }
    })


    return (
        <Form {...formHook}  >
            <h1 className='text-center text-2xl font-extrabold'>Sign in</h1>
            <p className='text-sm text-center mt-3 text-slate-400'>Login here</p>
            <form onSubmit={formHook.handleSubmit(props.action)} className='mx-auto grid gap-8 my-10 relative '>
                {props.loading && <div
                    className=' backdrop-blur-sm flex justify-center items-center absolute top-0 left-0 w-full h-full  cursor-not-allowed'>
                    <PuffLoader/>
                </div>}

                <FormField
                    control={formHook.control}
                    name="email"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input placeholder="john@gmail.com" {...field} className='md:h-12'/>
                            </FormControl>

                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={formHook.control}
                    name="password"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                                <Input placeholder="*********" {...field} className='md:h-12'/>
                            </FormControl>

                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <Button type="submit" className='md:h-14'>Sign In</Button>

            </form>
        </Form>
    );
};