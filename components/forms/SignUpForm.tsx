'use client'

import {EmailAuthInterface} from "@/app/supabaseTypes/interfaces";
import {useForm} from "react-hook-form";
import {z} from "zod";
import { emailSignupschema} from "@/app/schemas/zod.schema";
import {zodResolver} from "@hookform/resolvers/zod";
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {PuffLoader} from "react-spinners";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import * as React from "react";


interface LoginFormProps {
    loading: boolean;
    action: (data:EmailAuthInterface)=> void;
}
export const SignUpForm = ({loading,action} : LoginFormProps) => {
    const formHook = useForm<z.infer<typeof emailSignupschema>>({
        resolver: zodResolver(emailSignupschema),
        defaultValues: {
            username: '',
            email: '',
            password: '',
            verifyPassword: ''
        }
    })
    return (
        <Form {...formHook}  >
        <h1 className='text-center text-2xl font-extrabold'>Sign up</h1>
            <p className='text-sm text-center mt-3 text-slate-400'>Create an account to try our services</p>
            <form onSubmit={formHook.handleSubmit(action)} className='mx-auto grid gap-3 my-10 relative '>
                {loading && <div
                    className=' backdrop-blur-sm flex justify-center items-center absolute top-0 left-0 w-full h-full  cursor-not-allowed'>
                    <PuffLoader/>
                </div>}
                <FormField
                    control={formHook.control}
                    name="username"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Username</FormLabel>
                            <FormControl>
                                <Input placeholder="john Doe" {...field} className='md:h-12'/>
                            </FormControl>

                            <FormMessage/>
                        </FormItem>
                    )}
                />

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
                <FormField
                    control={formHook.control}
                    name="verifyPassword"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Verify your Password</FormLabel>
                            <FormControl>
                                <Input placeholder="*********" {...field} className='md:h-12'/>
                            </FormControl>

                            <FormMessage/>
                        </FormItem>
                    )}
                />
                <Button type="submit" className='md:h-14'  >Sign In</Button>

            </form>
        </Form>
    );
};