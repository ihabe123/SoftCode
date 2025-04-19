'use client';
import {Quantico} from "next/font/google";
import {Button} from "@/components/ui/button";

import {Menu, Moon, Sun} from "lucide-react";
import {useEffect, useState} from "react";
import {Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger,} from "@/components/ui/sheet";
import Link from "next/link";
import {useTheme} from "next-themes";

const BrandFont = Quantico({
    weight: '700',
    display: 'block',
    subsets: ['latin']
});

export const HomeNavbar = () => {
    const {theme, setTheme} = useTheme()
    const [isMobile, setIsMobile] = useState(false);


    useEffect(() => {
        setIsMobile(window.innerWidth <= 768);

        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);


    function toggleTheme() {
        setTheme(theme === 'light' ? 'dark' : 'light')
        localStorage.setItem('theme', theme === 'light' ? 'dark' : 'light')
    }

    return (
        <header className="w-full h-[75px] md:px-20 px-10 py-5 z-50 flex items-center justify-between bg-transparent">
            <h1 className={`md:text-4xl text-2xl text-white ${BrandFont.className}`}>SoftCode</h1>

            {isMobile ? (
                <Sheet>
                    <SheetTrigger>
                        <Menu/>
                    </SheetTrigger>
                    <SheetContent side="left">
                        <SheetHeader>
                            <SheetTitle>Menu Options:</SheetTitle>
                        </SheetHeader>
                        
                        <Button variant="outline" size="lg"  asChild><Link href='/auth'>Sign In</Link></Button>

                        <Button onClick={toggleTheme} size="icon">
                            {theme === 'dark' ? <Sun/> : <Moon/>}
                        </Button>

                    </SheetContent>
                </Sheet>
            ) : (
                <div className="flex gap-8 items-center">
                    <Link href='/auth'>
                        <Button className='h-12 w-full' variant='outline'>sign in</Button>
                    </Link>
                    <Link href="/auth">
                        <Button size='lg' className='h-12'>Get started</Button>
                    </Link>


                </div>
            )}
        </header>
    );
};
