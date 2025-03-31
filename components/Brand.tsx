import {Quantico} from "next/font/google";
import Link from "next/link";

export const BrandFont = Quantico({
    weight: '700',
    display: 'block',
    subsets: ['latin']
})
export const Brand = ({className}: { className: string }) => {
    return (
        <Link href='/'>
            <h1 className={`md:text-4xl text-2xl ${BrandFont.className} ${className} `}>SoftCode</h1>
        </Link>
    );
};