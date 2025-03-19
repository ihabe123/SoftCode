import type {Metadata} from "next";
import {Inter} from "next/font/google";
import "./globals.css";
import React, {Suspense} from "react";
import {ThemeProvider} from "@/components/ThemeProvider";
import {Toaster} from "@/components/ui/sonner"
import Loading from "@/app/loading";

import Providers from "@/components/Providers";


const QuanticoFont = Inter({
    weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
    display: 'swap',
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
        <html lang="en" suppressHydrationWarning className='class'>
        <body
            className={`${QuanticoFont.className} antialiasing`}
        >
        <ThemeProvider
            attribute="class"
            defaultTheme='light'
            enableSystem
            disableTransitionOnChange

        >

            <Suspense fallback={<Loading/>}>
                <Providers>
                    {children}
                </Providers>
            </Suspense>


            <Toaster position='top-right'/>
        </ThemeProvider>
        </body>
        </html>
    )
        ;
}
