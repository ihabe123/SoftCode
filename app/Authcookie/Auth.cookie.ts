'use server'
import {cookies} from "next/headers";
import {Session} from "next-auth";
import jwt from 'jsonwebtoken';


export async function decryptSessionCookie(){
    const cookie = await cookies()
 const decodedSession =  cookie.get('next-auth.session-token')?.value
    if(!decodedSession){ return 'decodedSession is empty'}
    return decodedSession;
}