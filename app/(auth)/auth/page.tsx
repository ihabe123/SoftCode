'use client'

import {useState} from "react";

import {toast} from "sonner";

import {signIn} from "next-auth/react";

import {LoginButton} from "@/components/Buttons/LoginButton";
import { signInWithGoogle } from "@/app/supabase/auth/auth";


const page = () => {


// eslint-disable-next-line react-hooks/rules-of-hooks
    const [loading, setLoading] = useState(false);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [loading1, setloading1] = useState(false)

    async function LoginGoogle() {
        setloading1(true)


        // const res = await signIn('google', {callbackUrl: `/dashboard/`})
        const res = await signInWithGoogle()

        if (res?.error) return toast.error(res.error.message)


        setloading1(false)
    }

    async function loginGithub() {
        setLoading(true);
        const res = await signIn('github', {callbackUrl: `/dashboard/`})
        if (res?.error) return toast.error(res.error);
        setloading1(false)
    }


    return (
        <section className='w-full h-screen  flex flex-col  justify-evenly items-center   '>

            <h1 className='font-extrabold text-2xl  text-center '>&#34;Unlock a world of
                possibilities — your journey begins with a single login.&#34;</h1>

            <div className='gap-5 flex flex-col  md:w-1/2  mx-auto w-full'>
                <LoginButton provider='google' Loginfn={LoginGoogle} loading={loading1}/>
                <LoginButton provider='github' Loginfn={loginGithub} loading={loading}/>
            </div>

            <h1 className='text-base'>
                <span className='underline underline-offset-2 font-extrabold decoration-2'>Note</span>
                :
                For security reasons , we didn&#39;t support credentials provider


            </h1>


        </section>
    )
}
export default page;




