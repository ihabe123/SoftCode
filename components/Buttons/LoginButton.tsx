
import {Button} from "@/components/ui/button";

import GoogleSvg from "@/app/svg/GoogleSvg";

import {GithubSvg} from "@/app/svg/GithubSvg";

interface Props {
    provider : 'google'|'github',
    Loginfn? : () => void,
    loading? : boolean

}

export const LoginButton = ({provider,Loginfn,loading}:Props) => {



    return (
     <Button className=' rounded-full w-full border-black text-sm hover:scale-105
     hover:-translate-y-0.5 duration-100 transition-transform transform bg-black
     dark:bg-white'
             loading={loading}
             onClick={Loginfn}  >
         {provider ==='google' && <GoogleSvg/>}
         {provider ==='github' && <GithubSvg/>}
         sign In with {provider}
     </Button>
    );
};