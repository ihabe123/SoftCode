import type {Metadata} from "next";
import {Inter} from "next/font/google";
import "./globals.css";
import React, {Suspense} from "react";
import {ThemeProvider} from "@/components/ThemeProvider";
import {Toaster} from "@/components/ui/sonner"
import Loading from "@/app/loading";

import Providers from "@/components/Providers";
import {CustomReactQueryProvider} from "@/app/react-query/CustomReactQueryProvider";
import { SessionContext } from "./GlobalContext/sessionContext";


const InterFont = Inter({
    weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
    display: 'swap',
    subsets: ['latin']
});

export const metadata: Metadata = {
    title: "SoftCode",
    description: "Dev Mode",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {


    return (
        <html lang="en" suppressHydrationWarning className='dark'>
        <body
            className={`${InterFont.className} antialiasing`}
        >

        <ThemeProvider
            attribute="class"
            defaultTheme='dark'
            
            disableTransitionOnChange

        >



            <Suspense fallback={<Loading/>}>
           
                <Providers>
                    <CustomReactQueryProvider>

                        {children}
                    </CustomReactQueryProvider>
                </Providers>
            </Suspense>


            <Toaster position='top-center'/>
        </ThemeProvider>
        </body>
        </html>
    )
        ;
}
