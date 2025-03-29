import {z} from 'zod';

export const emailLoginschema = z.object({
    email: z.string().email('email must be valid'),
    password: z.string().nonempty('password must be valid')
})
export const emailSignupschema = z.object({
    username: z.string().nonempty('username must be valid'),
    email: z.string().email('email must be valid'),
    password: z.string().nonempty('password must be valid').min(5, 'Password must be at least 5 characters long'),
    verifyPassword: z.string().nonempty('password must be valid')


}).refine((data) =>
        data.password === data.verifyPassword,
    {
        message: 'Passwords do not match',
        path: ['verifyPassword']
    }
)
export const companySchema = z.object({
    name: z.string().min(2, 'name is very short').max(20, 'too much'),
    logo: z.instanceof(File, {message: 'logo is empty'})
        .refine((file) => file.type.startsWith("image/"), "Only images allowed")
        .refine((file) => file.size < 2 * 1024 * 1024, "File must be under 2MB"),
    info: z.string().min(10, 'More information = better app')
})
export const AdminLoginSchema = z.object({
    email: z.string().email('email must be valid'),
    password: z.string().nonempty('password must be valid')
})