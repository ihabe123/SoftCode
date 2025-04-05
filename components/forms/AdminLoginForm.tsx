'use client'
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {AdminLoginSchema} from "@/app/schemas/zod.schema";
import {zodResolver} from "@hookform/resolvers/zod";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {useState} from "react";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Brand} from "@/components/Brand";
import {signIn} from "next-auth/react";
import {useRouter} from "next/navigation";


export const AdminLoginForm = () => {
    const [loading, setLoading] = useState<boolean>(false)
    const router = useRouter()

    async function handleSubmit(data: z.infer<typeof AdminLoginSchema>) {
        const t = await signIn('credentials', {
            email: data.email,
            password: data.password,

        })

        if (t?.ok) {
            router.push('/admin/dashbaord')
        }
    }

    const loginForm = useForm<z.infer<typeof AdminLoginSchema>>({
        resolver: zodResolver(AdminLoginSchema),
        defaultValues: {
            email: "",
            password: ""
        }
    })
    return (
        <Card className='w-1/2 mx-auto h-full flex items-center '>
            <div className='w-full'>
                <CardHeader className='text-center gap-4'>
                    <CardTitle className='mx-auto'><Brand className='mx-auto'/></CardTitle>
                    <h1>Admin login form</h1>
                    <CardDescription>Please login to visit the Admin Dashboard</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...loginForm}>
                        <form onSubmit={loginForm.handleSubmit(handleSubmit)} className='grid gap-7'>
                            <FormField
                                control={loginForm.control}
                                name="email"
                                render={({field}) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="John@gmail.com" {...field} className='FormInput'/>
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={loginForm.control}
                                name="password"
                                render={({field}) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input placeholder="*******" {...field} className='FormInput'/>
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                )}
                            />
                            <Button type='submit' loading={loading} className='FormButton'>Submit here</Button>
                        </form>
                    </Form>
                </CardContent>
            </div>
        </Card>
    );
};