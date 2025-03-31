import NextAuth from "next-auth";
import {authOptions} from "@/app/nextAuth/nextAuthOptions";

const handler = (req: Request, res: Response) => NextAuth(req, res, authOptions);

// Export the handler function for GET and POST requests
export const GET = handler;
export const POST = handler;
