// types/next-sign-in.d.ts or src/types/next-sign-in.d.ts


import {DefaultSession} from 'next-auth';

declare module 'next-auth' {
    interface Session {
        user: {
            id: string;
        } & DefaultSession['user'];
    }
}